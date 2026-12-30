import { spawn } from 'node:child_process';
import { mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { describe, expect, it, type TestContext } from 'vitest';
import {
  CLOUD_PARITY_CASES,
  type CloudParityCase,
} from './cloudParityCases.js';
import { startFakeAws } from './fakeAws.js';

const NATIVE_BINARY = process.env.ENVILDER_NATIVE_BIN;
const NODE_CLI = resolve('lib/envilder/apps/cli/entry/Index.js');
const SKIP_REASON = NATIVE_BINARY
  ? ''
  : ' (skipped: set ENVILDER_NATIVE_BIN to the native binary)';

/** Every run gets its own directory and fake account. */
async function observe(
  command: readonly string[],
  parityCase: CloudParityCase,
  onTestFinished: TestContext['onTestFinished'],
) {
  const workspace = await mkdtemp(join(tmpdir(), 'envilder-cloud-parity-'));
  onTestFinished(() => rm(workspace, { recursive: true, force: true }));
  const fake = await startFakeAws(parityCase.account);
  onTestFinished(() => fake.close());
  await Promise.all(
    Object.entries(parityCase.files ?? {}).map(([name, content]) =>
      writeFile(join(workspace, name), content),
    ),
  );
  const [program, ...args] = [...command, ...parityCase.args];
  const child = spawn(program, args, {
    cwd: workspace,
    // Only fake credentials and a local endpoint reach the child.
    env: {
      PATH: process.env.PATH,
      SystemRoot: process.env.SystemRoot,
      HOME: workspace,
      USERPROFILE: workspace,
      AWS_EC2_METADATA_DISABLED: 'true',
      AWS_ACCESS_KEY_ID: 'fake-access-key-id',
      AWS_SECRET_ACCESS_KEY: 'fake-secret-access-key',
      AWS_REGION: 'eu-west-1',
      AWS_ENDPOINT_URL: fake.url,
      ...parityCase.env,
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  const stdout: Buffer[] = [];
  const stderr: Buffer[] = [];
  child.stdout.on('data', (chunk) => stdout.push(chunk));
  child.stderr.on('data', (chunk) => stderr.push(chunk));
  const status = await new Promise((exited, failed) => {
    child.on('error', failed);
    child.on('close', exited);
  });
  const names = (await readdir(workspace)).sort();
  const files = await Promise.all(
    names.map(async (name) => [
      name,
      await readFile(join(workspace, name), 'utf-8'),
    ]),
  );
  return {
    status,
    stdout: Buffer.concat(stdout).toString('utf-8'),
    stderr: Buffer.concat(stderr).toString('utf-8'),
    files: Object.fromEntries(files),
    writes: fake.writes(),
  };
}

describe.skipIf(!NATIVE_BINARY)(
  `Native CLI parity with a fake AWS account${SKIP_REASON}`,
  () => {
    it.concurrent.for(CLOUD_PARITY_CASES)(
      'Should_BehaveLikeTheNodeCli_When_$name',
      async (parityCase, { onTestFinished }) => {
        // Arrange
        const expected = await observe(
          [process.execPath, NODE_CLI],
          parityCase,
          onTestFinished,
        );

        // Act
        const actual = await observe(
          [resolve(NATIVE_BINARY as string)],
          parityCase,
          onTestFinished,
        );

        // Assert
        expect(actual).toEqual(expected);
      },
      60_000,
    );
  },
);
