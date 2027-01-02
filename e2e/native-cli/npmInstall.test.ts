import {
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import spawn from 'cross-spawn';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { PLATFORMS } from '../../scripts/npm-packages.mjs';
import {
  assembleWithHostBinary,
  HOST_PLATFORM,
} from '../../tests/cli/support/nativePackages.js';
import {
  type PackedPackage,
  startFakeRegistry,
} from './support/fakeRegistry.js';

const NATIVE_BINARY = process.env.ENVILDER_NATIVE_BIN;
const SKIP_REASON = NATIVE_BINARY
  ? ''
  : ' (skipped: set ENVILDER_NATIVE_BIN to the native binary)';
const { version } = JSON.parse(readFileSync('package.json', 'utf-8'));
const TIMEOUT = 120_000;

type Run = { readonly status: number | null; readonly output: string };

describe.skipIf(!NATIVE_BINARY)(`Native CLI npm install${SKIP_REASON}`, () => {
  let workspace: string;
  let packed: PackedPackage[];

  /** Nothing of the user's npm or pnpm setup, so no run can reach a registry. */
  const environment = (): NodeJS.ProcessEnv => {
    const home = join(workspace, 'home');
    const inherited = Object.entries(process.env).filter(
      ([name]) => !/^p?npm_/i.test(name),
    );
    return {
      ...Object.fromEntries(inherited),
      HOME: home,
      USERPROFILE: home,
      APPDATA: join(home, 'appdata'),
      LOCALAPPDATA: join(home, 'localappdata'),
      XDG_CACHE_HOME: join(home, 'cache'),
      XDG_DATA_HOME: join(home, 'data'),
      XDG_CONFIG_HOME: join(home, 'config'),
      npm_config_cache: join(home, 'npm-cache'),
      npm_config_userconfig: join(home, 'npmrc'),
      npm_config_prefix: join(home, 'npm-prefix'),
    };
  };

  const run = (
    command: string,
    args: readonly string[],
    cwd: string,
  ): Promise<Run> => {
    const child = spawn(command, args, { cwd, env: environment() });
    let output = '';
    child.stdout?.on('data', (chunk) => {
      output += chunk;
    });
    child.stderr?.on('data', (chunk) => {
      output += chunk;
    });
    return new Promise((resolveRun, reject) => {
      child.on('error', reject);
      child.on('close', (status) => resolveRun({ status, output }));
    });
  };

  const installedCommand = (consumer: string): string => {
    const name = process.platform === 'win32' ? 'envilder.cmd' : 'envilder';
    return join(consumer, 'node_modules', '.bin', name);
  };

  const emptyDirectory = (name: string): string => {
    const directory = join(workspace, name);
    mkdirSync(directory, { recursive: true });
    return directory;
  };

  const consumerOfTarballs = (name: string): string => {
    const directory = emptyDirectory(name);
    const [launcher, ...platforms] = [...packed].reverse();
    const fileOf = (it: PackedPackage) =>
      `file:${it.tarball.replaceAll('\\', '/')}`;
    const nameOf = (it: PackedPackage) =>
      JSON.parse(readFileSync(join(it.directory, 'package.json'), 'utf-8'))
        .name;
    writeFileSync(
      join(directory, 'package.json'),
      JSON.stringify({
        name: 'consumer',
        private: true,
        dependencies: { envilder: fileOf(launcher) },
        overrides: Object.fromEntries(
          platforms.map((it) => [nameOf(it), fileOf(it)]),
        ),
      }),
    );
    return directory;
  };

  const install = async (
    consumer: string,
    options: readonly string[] = [],
  ): Promise<void> => {
    const installation = await run(
      'npm',
      ['install', '--offline', '--no-audit', '--no-fund', ...options],
      consumer,
    );
    if (installation.status !== 0) {
      throw new Error(`npm install failed: ${installation.output}`);
    }
  };

  beforeAll(async () => {
    workspace = mkdtempSync(join(tmpdir(), 'envilder-install-'));
    mkdirSync(join(workspace, 'home'));
    const packages = assembleWithHostBinary(
      workspace,
      resolve(NATIVE_BINARY as string),
    );
    const tarballs = emptyDirectory('tarballs');
    const folders = [...PLATFORMS.map((it) => `cli-${it}`), 'envilder'];
    packed = [];
    for (const folder of folders) {
      const directory = join(packages, folder);
      const actual = await run(
        'npm',
        ['pack', directory, '--pack-destination', tarballs],
        workspace,
      );
      expect(actual.status, actual.output).toBe(0);
      const prefix = folder === 'envilder' ? 'envilder' : `envilder-${folder}`;
      packed.push({
        directory,
        tarball: join(tarballs, `${prefix}-${version}.tgz`),
      });
    }
  }, TIMEOUT);

  afterAll(() => {
    rmSync(workspace, { recursive: true, force: true });
  });

  it(
    'Should_InstallOnlyTheHostBinary_When_InstallingFromTarballs',
    async () => {
      // Arrange
      const consumer = consumerOfTarballs('tarball-consumer');

      // Act
      await install(consumer);
      const actual = await run(
        installedCommand(consumer),
        ['--version'],
        consumer,
      );

      // Assert
      expect(readdirSync(join(consumer, 'node_modules', '@envilder'))).toEqual([
        `cli-${HOST_PLATFORM}`,
      ]);
      expect(actual).toEqual({ status: 0, output: `${version}\n` });
    },
    TIMEOUT,
  );

  it(
    'Should_ExplainTheMissingBinary_When_OptionalDependenciesAreOmitted',
    async () => {
      // Arrange
      const consumer = consumerOfTarballs('omitting-consumer');

      // Act
      await install(consumer, ['--omit=optional']);
      const actual = await run(
        installedCommand(consumer),
        ['--version'],
        consumer,
      );

      // Assert
      expect(actual.status, actual.output).toBe(1);
      expect(actual.output).toContain('--omit=optional');
    },
    TIMEOUT,
  );

  it.each([
    ['Npx', { tool: 'npx', command: 'npm', verb: ['exec', '--yes', '--'] }],
    ['PnpmDlx', { tool: 'pnpm dlx', command: 'pnpm', verb: ['dlx'] }],
  ] as const)(
    'Should_RunTheBinary_When_StartedWith%s',
    async (_name, { tool, command, verb }) => {
      // Arrange
      const registry = await startFakeRegistry(packed);
      const directory = emptyDirectory(`${command}-runner`);
      const [first, ...rest] = verb;
      const args = [
        first,
        `--registry=${registry.url}`,
        ...rest,
        `envilder@${version}`,
        '--version',
      ];

      // Act
      const actual = await run(command, args, directory);
      registry.close();

      // Assert
      expect(actual.status, `${tool}: ${actual.output}`).toBe(0);
      expect(actual.output).toContain(version);
    },
    TIMEOUT,
  );
});
