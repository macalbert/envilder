import { spawn } from 'node:child_process';
import { mkdtemp, readdir, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { describe, expect, it, type TestContext } from 'vitest';
import { startFakeAws } from './support/fakeAws.js';
import { fakeAwsEnvironment } from './support/fakeAwsEnvironment.js';
import {
  TERMINAL_PARITY_CASES,
  TYPED_VALUE,
} from './support/terminalParityCases.js';

const NATIVE_BINARY = process.env.ENVILDER_NATIVE_BIN;
const NODE_CLI = resolve('lib/envilder/apps/cli/entry/Index.js');
const CAN_RUN = NATIVE_BINARY && process.platform === 'linux';
const SKIP_REASON = CAN_RUN
  ? ''
  : ' (skipped: needs Linux and ENVILDER_NATIVE_BIN)';
const QUESTION = 'Value for NEW_KEY (hidden): ';

function shellQuoted(path: string): string {
  return `'${path.replaceAll("'", `'\\''`)}'`;
}

/** `script` gives the command a terminal and prints what its screen shows. */
async function observe(
  command: string,
  keys: string | Uint8Array,
  onTestFinished: TestContext['onTestFinished'],
) {
  const workspace = await mkdtemp(join(tmpdir(), 'envilder-terminal-parity-'));
  onTestFinished(() => rm(workspace, { recursive: true, force: true }));
  const fake = await startFakeAws({});
  onTestFinished(() => fake.close());
  const push = `${command} --push --key=NEW_KEY --secret-path=/fake/new-1`;
  const child = spawn('script', ['-qec', push, '/dev/null'], {
    cwd: workspace,
    env: {
      ...fakeAwsEnvironment(workspace, fake.url),
      SHELL: '/bin/sh',
      TERM: 'xterm',
    },
    stdio: ['pipe', 'pipe', 'inherit'],
  });
  onTestFinished(() => {
    child.kill();
  });
  const status = new Promise((exited, failed) => {
    child.on('error', failed);
    child.on('close', exited);
  });
  let screen = '';
  child.stdout.setEncoding('utf-8');
  await new Promise<void>((asked) => {
    child.stdout.on('data', (text: string) => {
      screen += text;
      if (screen.includes(QUESTION)) asked();
    });
    child.stdout.on('end', asked);
  });
  child.stdin.write(keys);
  const exitCode = await status;
  const names = (await readdir(workspace)).sort();
  const files = await Promise.all(
    names.map(async (name) => [
      name,
      await readFile(join(workspace, name), 'utf-8'),
    ]),
  );
  return {
    status: exitCode,
    screen,
    files: Object.fromEntries(files),
    writes: fake.writes(),
  };
}

describe.skipIf(!CAN_RUN)(`Native CLI terminal parity${SKIP_REASON}`, () => {
  it.concurrent.for(
    TERMINAL_PARITY_CASES.map(
      (parityCase) => [parityCase.name, parityCase] as const,
    ),
  )(
    'Should_BehaveLikeTheNodeCli_When_%s',
    async ([, { keys, status, writes }], { onTestFinished }) => {
      // Arrange
      const expected = await observe(
        `${shellQuoted(process.execPath)} ${shellQuoted(NODE_CLI)}`,
        keys,
        onTestFinished,
      );

      // Act
      const actual = await observe(
        shellQuoted(resolve(NATIVE_BINARY as string)),
        keys,
        onTestFinished,
      );

      // Assert
      expect(actual).toEqual(expected);
      expect(actual).toMatchObject({ status, writes });
      expect(actual.screen).toContain(QUESTION);
      expect(actual.screen).not.toContain(TYPED_VALUE);
    },
    60_000,
  );
});
