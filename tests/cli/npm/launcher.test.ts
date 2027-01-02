import { type ChildProcess, spawn } from 'node:child_process';
import {
  chmodSync,
  cpSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import {
  assembleWithHostBinary,
  BINARY_NAME,
  HOST_PLATFORM,
} from '../support/nativePackages.js';

const PACKAGE = `@envilder/cli-${HOST_PLATFORM}`;
const ON_WINDOWS = process.platform === 'win32';

type Run = {
  readonly status: number | null;
  readonly signal: NodeJS.Signals | null;
  readonly stdout: string;
  readonly stderr: string;
};

function collect(child: ChildProcess): Promise<Run> {
  let stdout = '';
  let stderr = '';
  child.stdout?.on('data', (chunk) => {
    stdout += chunk;
  });
  child.stderr?.on('data', (chunk) => {
    stderr += chunk;
  });
  return new Promise((resolve, reject) => {
    child.on('error', reject);
    child.on('close', (status, signal) =>
      resolve({ status, signal, stdout, stderr }),
    );
  });
}

/** Node.js stands for the native binary, so each test can script it. */
describe('npm launcher of the native CLI', () => {
  let workspace: string;
  let installed: string;
  let withoutPlatformPackage: string;
  let withoutThisPlatform: string;
  let withUnstartableBinary: string;

  const install = (packages: string, name: string): string => {
    const modules = join(workspace, name, 'node_modules');
    cpSync(join(packages, 'envilder'), join(modules, 'envilder'), {
      recursive: true,
    });
    cpSync(join(packages, `cli-${HOST_PLATFORM}`), join(modules, PACKAGE), {
      recursive: true,
    });
    return modules;
  };

  const launcherOf = (modules: string) =>
    join(modules, 'envilder', 'bin', 'envilder.js');

  const start = (modules: string, args: readonly string[]) =>
    spawn(process.execPath, [launcherOf(modules), ...args], {
      stdio: ['pipe', 'pipe', 'pipe'],
    });

  const run = (modules: string, args: readonly string[], input = '') => {
    const child = start(modules, args);
    child.stdin.end(input);
    return collect(child);
  };

  const signalOnceReady = async (
    script: string,
    signal: NodeJS.Signals,
  ): Promise<Run> => {
    const child = start(installed, ['-e', script]);
    const finished = collect(child);
    child.stdout.once('data', () => child.kill(signal));
    return finished;
  };

  beforeAll(() => {
    workspace = mkdtempSync(join(tmpdir(), 'envilder-launcher-'));
    const packages = assembleWithHostBinary(workspace, process.execPath);
    installed = install(packages, 'installed');

    withoutPlatformPackage = install(packages, 'missing');
    rmSync(join(withoutPlatformPackage, PACKAGE), { recursive: true });

    withoutThisPlatform = install(packages, 'unsupported');
    const manifest = join(withoutThisPlatform, 'envilder', 'package.json');
    const content = JSON.parse(readFileSync(manifest, 'utf-8'));
    delete content.optionalDependencies[PACKAGE];
    writeFileSync(manifest, JSON.stringify(content));

    withUnstartableBinary = install(packages, 'unstartable');
    chmodSync(join(withUnstartableBinary, PACKAGE, 'bin', BINARY_NAME), 0o644);
  }, 60_000);

  afterAll(() => {
    rmSync(workspace, { recursive: true, force: true });
  });

  it('Should_PassArgumentsUnchanged_When_RunningTheBinary', async () => {
    // Arrange
    const args = ['--map=a b.json', '"quoted"', '', 'ñ-💥', '--', '-x'];
    const script = 'console.log(JSON.stringify(process.argv.slice(1)))';

    // Act
    const actual = await run(installed, ['-e', script, '--', ...args]);

    // Assert
    expect(JSON.parse(actual.stdout)).toEqual(args);
  });

  it('Should_ConnectTheStandardStreams_When_RunningTheBinary', async () => {
    // Arrange
    const script =
      'process.stdin.pipe(process.stdout); process.stderr.write("to stderr")';

    // Act
    const actual = await run(installed, ['-e', script], 'from stdin');

    // Assert
    expect(actual).toEqual({
      status: 0,
      signal: null,
      stdout: 'from stdin',
      stderr: 'to stderr',
    });
  });

  it('Should_ExitWithTheSameCode_When_TheBinaryFails', async () => {
    // Arrange
    const script = 'process.exit(127)';

    // Act
    const actual = await run(installed, ['-e', script]);

    // Assert
    expect(actual.status).toBe(127);
  });

  it.skipIf(ON_WINDOWS)(
    'Should_DieOfTheSameSignal_When_TheBinaryIsKilled',
    async () => {
      // Arrange
      const script = 'process.kill(process.pid, "SIGKILL")';

      // Act
      const actual = await run(installed, ['-e', script]);

      // Assert
      expect(actual.signal).toBe('SIGKILL');
    },
  );

  it.skipIf(ON_WINDOWS).each([
    ['Sigusr1', 'SIGUSR1'],
    ['Sigpipe', 'SIGPIPE'],
    ['Sigxfsz', 'SIGXFSZ'],
  ] as const)(
    'Should_DieOfTheSameSignal_When_NodeHandles%s',
    async (_name, signal) => {
      // Arrange
      const script = `process.on("${signal}", () => {});
        process.removeAllListeners("${signal}");
        process.kill(process.pid, "${signal}");
        setTimeout(() => {}, 5000);`;

      // Act
      const actual = await run(installed, ['-e', script]);

      // Assert
      expect(actual.signal).toBe(signal);
    },
  );

  it.skipIf(ON_WINDOWS).each([
    ['Sigterm', 'SIGTERM'],
    ['Sighup', 'SIGHUP'],
    ['Sigint', 'SIGINT'],
  ] as const)(
    'Should_ForwardTheSignal_When_TheLauncherReceives%s',
    async (_name, signal) => {
      // Arrange
      const script = `process.on("${signal}", () => process.exit(42));
        setInterval(() => {}, 1000); console.log("ready")`;

      // Act
      const actual = await signalOnceReady(script, signal);

      // Assert
      expect(actual.status).toBe(42);
    },
  );

  it.skipIf(ON_WINDOWS)(
    'Should_ForwardTheSignal_When_ItArrivesBeforeSpawnReturns',
    async () => {
      // Arrange
      const ready = join(workspace, 'ready');
      const script = `process.on("SIGTERM", () => process.exit(42));
        setTimeout(() => {}, 2000);
        require("node:fs").writeFileSync(${JSON.stringify(ready)}, "")`;
      const signalDuringSpawn = join(workspace, 'signalDuringSpawn.cjs');
      writeFileSync(
        signalDuringSpawn,
        `const childProcess = require("node:child_process");
        const { existsSync } = require("node:fs");
        const { syncBuiltinESMExports } = require("node:module");
        const { spawn } = childProcess;
        childProcess.spawn = (...args) => {
          const child = spawn(...args);
          while (!existsSync(${JSON.stringify(ready)})) {}
          process.kill(process.pid, "SIGTERM");
          return child;
        };
        syncBuiltinESMExports();`,
      );

      // Act
      const actual = await collect(
        spawn(process.execPath, [
          '--require',
          signalDuringSpawn,
          launcherOf(installed),
          '-e',
          script,
        ]),
      );

      // Assert
      expect(actual).toMatchObject({ status: 42, signal: null });
    },
  );

  it('Should_ExplainHowToInstall_When_ThePlatformPackageIsMissing', async () => {
    // Arrange
    const args = ['--version'];

    // Act
    const actual = await run(withoutPlatformPackage, args);

    // Assert
    expect(actual.status).toBe(1);
    expect(actual.stderr).toContain(PACKAGE);
    expect(actual.stderr).toContain('--omit=optional');
    expect(actual.stdout).toBe('');
  });

  it('Should_NameTheSupportedPlatforms_When_ThisOneHasNoBinary', async () => {
    // Arrange
    const args = ['--version'];

    // Act
    const actual = await run(withoutThisPlatform, args);

    // Assert
    expect(actual.status).toBe(1);
    expect(actual.stderr).toContain(`no binary for ${HOST_PLATFORM}`);
    expect(actual.stderr).toContain('Supported platforms:');
  });

  it.skipIf(ON_WINDOWS)(
    'Should_SayHowToRepair_When_TheBinaryCannotStart',
    async () => {
      // Arrange
      const args = ['--version'];

      // Act
      const actual = await run(withUnstartableBinary, args);

      // Assert
      expect(actual.status).toBe(1);
      expect(actual.stderr).toContain('EACCES');
      expect(actual.stderr).toContain('Reinstall');
    },
  );
});
