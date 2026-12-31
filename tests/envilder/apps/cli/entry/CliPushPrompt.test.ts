import { existsSync } from 'node:fs';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { PassThrough } from 'node:stream';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { main } from '../../../../../src/envilder/apps/cli/entry/Cli';
import { SilentExitError } from '../../../../../src/envilder/apps/cli/errors/SilentExitError';
import { AwsSsmSecretProvider } from '../../../../../src/envilder/core/infrastructure/aws/AwsSsmSecretProvider';

const REQUIRED_OPTIONS =
  'Single-secret push requires non-empty --key, --value, and --secret-path.';

function fakeTerminal(): PassThrough {
  return Object.assign(new PassThrough(), {
    isTTY: true,
    setRawMode: vi.fn(),
  });
}

describe('Cli single-secret push without a value', () => {
  const originalStdin = Object.getOwnPropertyDescriptor(process, 'stdin');
  const originalStderrIsTTY = process.stderr.isTTY;
  let workDir: string;
  let mapPath: string;
  let stdin: PassThrough;
  let screen: string[];
  let setSecret: ReturnType<typeof vi.spyOn>;

  function run(options: readonly string[]): Promise<void> {
    process.argv = ['node', 'envilder', `--map=${mapPath}`, ...options];
    return main();
  }

  beforeEach(async () => {
    workDir = await mkdtemp(join(tmpdir(), 'envilder-push-prompt-'));
    mapPath = join(workDir, 'envilder.json');
    stdin = fakeTerminal();
    Object.defineProperty(process, 'stdin', {
      value: stdin,
      configurable: true,
    });
    Object.defineProperty(process.stderr, 'isTTY', {
      value: true,
      configurable: true,
    });
    vi.stubEnv('CI', '');
    screen = [];
    const record = (...parts: unknown[]) => {
      screen.push(parts.map(String).join(' '));
      return true;
    };
    vi.spyOn(process.stderr, 'write').mockImplementation(record);
    vi.spyOn(console, 'log').mockImplementation(record);
    vi.spyOn(console, 'info').mockImplementation(record);
    vi.spyOn(console, 'error').mockImplementation(record);
    setSecret = vi
      .spyOn(AwsSsmSecretProvider.prototype, 'setSecret')
      .mockResolvedValue(undefined);
  });

  afterEach(async () => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
    Object.defineProperty(
      process,
      'stdin',
      originalStdin as PropertyDescriptor,
    );
    Object.defineProperty(process.stderr, 'isTTY', {
      value: originalStderrIsTTY,
      configurable: true,
    });
    await rm(workDir, { recursive: true, force: true });
  });

  it.each([
    { name: 'PushIsGiven', options: ['--push', '--secret-path=/fake/key'] },
    { name: 'PushIsOmitted', options: ['--secret-path=/fake/key'] },
    { name: 'TheDeprecatedPathIsGiven', options: ['--ssm-path=/fake/key'] },
  ])('Should_PushTheTypedValueAndRecordIt_When_$name', async ({ options }) => {
    // Arrange
    stdin.write('fake-typed-value\r');

    // Act
    await run(['--key=API_KEY', ...options]);

    // Assert
    expect(setSecret).toHaveBeenCalledExactlyOnceWith(
      '/fake/key',
      'fake-typed-value',
    );
    expect(JSON.parse(await readFile(mapPath, 'utf-8'))).toEqual({
      API_KEY: '/fake/key',
    });
    expect(screen.join('')).not.toContain('fake-typed-value');
  });

  it('Should_ShowWhereItGoesBeforeAsking_When_TheMapFileNamesAProvider', async () => {
    // Arrange
    await writeFile(mapPath, '{"$config":{"provider":"aws"}}');
    stdin.write('fake-typed-value\r');

    // Act
    await run(['--key=API_KEY', '--secret-path=/fake/key']);

    // Assert
    expect(screen[0]).toContain('provider=aws');
    expect(screen[1]).toBe('Value for API_KEY (hidden): ');
  });

  it.each([
    { name: 'TheAnswerIsEmpty', typed: '\r' },
    { name: 'SeveralLinesArePasted', typed: 'fake-1\rfake-2\r' },
    { name: 'CtrlCIsPressed', typed: 'fake\x03' },
  ])('Should_WriteNothing_When_$name', async ({ typed }) => {
    // Arrange
    stdin.write(typed);

    // Act
    const actual = await run([
      '--key=API_KEY',
      '--secret-path=/fake/key',
    ]).catch((error: unknown) => error);

    // Assert
    expect(actual).toBeInstanceOf(Error);
    expect(screen.join('')).toContain('Value for API_KEY (hidden): ');
    expect(setSecret).not.toHaveBeenCalled();
    expect(existsSync(mapPath)).toBe(false);
  });

  it('Should_ExitWith130_When_CtrlCIsPressed', async () => {
    // Arrange
    stdin.write('\x03');

    // Act
    const action = run(['--key=API_KEY', '--secret-path=/fake/key']);

    // Assert
    await expect(action).rejects.toEqual(new SilentExitError(130));
  });

  it.each([
    {
      name: 'TheValueIsEmpty',
      options: ['--key=A', '--value=', '--secret-path=/a'],
    },
    { name: 'TheKeyIsMissing', options: ['--secret-path=/a'] },
    { name: 'TheKeyIsEmpty', options: ['--key=', '--secret-path=/a'] },
    { name: 'ThePathIsMissing', options: ['--key=A'] },
  ])('Should_FailWithoutAsking_When_$name', async ({ options }) => {
    // Act
    const action = run(options);

    // Assert
    await expect(action).rejects.toThrow(REQUIRED_OPTIONS);
    expect(screen).toEqual([]);
  });

  it('Should_FailWithoutAsking_When_RunningInCi', async () => {
    // Arrange
    vi.stubEnv('CI', 'true');

    // Act
    const action = run(['--key=API_KEY', '--secret-path=/fake/key']);

    // Assert
    await expect(action).rejects.toThrow(REQUIRED_OPTIONS);
    expect(screen).toEqual([]);
  });

  it('Should_NotAsk_When_TheValueIsGiven', async () => {
    // Act
    await run([
      '--key=API_KEY',
      '--value=fake-given',
      '--secret-path=/fake/key',
    ]);

    // Assert
    expect(setSecret).toHaveBeenCalledExactlyOnceWith(
      '/fake/key',
      'fake-given',
    );
    expect(screen.join('')).not.toContain('hidden');
  });
});
