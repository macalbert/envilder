import { spawn } from 'node:child_process';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import {
  MAP_FILES,
  PARITY_CASES,
  type ParityCase,
} from './support/parityCases.js';

const NATIVE_BINARY = process.env.ENVILDER_NATIVE_BIN;
const NODE_CLI = resolve('lib/envilder/apps/cli/entry/Index.js');
const SKIP_REASON = NATIVE_BINARY
  ? ''
  : ' (skipped: set ENVILDER_NATIVE_BIN to the native binary)';

type Run = {
  readonly status: number | null;
  readonly stdout: string;
  readonly stderr: string;
};

describe.skipIf(!NATIVE_BINARY)(`Native CLI parity${SKIP_REASON}`, () => {
  let workspace: string;
  let projectDirectory: string;
  let emptyDirectory: string;

  beforeAll(async () => {
    workspace = await mkdtemp(join(tmpdir(), 'envilder-parity-'));
    projectDirectory = join(workspace, 'project');
    emptyDirectory = join(workspace, 'empty');
    await mkdir(projectDirectory);
    await mkdir(emptyDirectory);
    await Promise.all(
      Object.entries(MAP_FILES).map(([name, content]) =>
        writeFile(join(projectDirectory, name), content),
      ),
    );
  });

  afterAll(async () => {
    await rm(workspace, { recursive: true, force: true });
  });

  /** No inherited variable reaches a child, so no run can use credentials. */
  function environmentOf(parityCase: ParityCase): NodeJS.ProcessEnv {
    return {
      PATH: process.env.PATH,
      SystemRoot: process.env.SystemRoot,
      HOME: workspace,
      USERPROFILE: workspace,
      AWS_EC2_METADATA_DISABLED: 'true',
      ...parityCase.env,
    };
  }

  function run(
    command: string,
    args: readonly string[],
    parityCase: ParityCase,
  ): Promise<Run> {
    const child = spawn(command, args, {
      cwd: parityCase.withoutDefaultMapFile ? emptyDirectory : projectDirectory,
      env: environmentOf(parityCase),
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    const stdout: Buffer[] = [];
    const stderr: Buffer[] = [];
    child.stdout.on('data', (chunk) => stdout.push(chunk));
    child.stderr.on('data', (chunk) => stderr.push(chunk));
    return new Promise((resolveRun, reject) => {
      child.on('error', reject);
      child.on('close', (status) =>
        resolveRun({
          status,
          stdout: Buffer.concat(stdout).toString('utf-8'),
          stderr: Buffer.concat(stderr).toString('utf-8'),
        }),
      );
    });
  }

  it.concurrent.each(
    PARITY_CASES.map((parityCase) => [parityCase.name, parityCase] as const),
  )(
    'Should_BehaveLikeTheNodeCli_When_%s',
    async (_name, parityCase) => {
      // Arrange
      const expected = await run(
        process.execPath,
        [NODE_CLI, ...parityCase.args],
        parityCase,
      );

      // Act
      const actual = await run(
        resolve(NATIVE_BINARY as string),
        parityCase.args,
        parityCase,
      );

      // Assert
      expect(actual).toEqual(expected);
    },
    30_000,
  );
});
