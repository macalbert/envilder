import { PassThrough, Writable } from 'node:stream';
import { describe, expect, it, vi } from 'vitest';
import { SilentExitError } from '../../../../../src/envilder/apps/cli/errors/SilentExitError';
import {
  askHiddenValue,
  canAskForValue,
} from '../../../../../src/envilder/apps/cli/prompt/HiddenValuePrompt';
import { InvalidArgumentError } from '../../../../../src/envilder/core/domain/errors/DomainErrors';

const SECRET = {
  key: 'API_KEY',
  secretPath: '/fake/key',
  mapFile: 'envilder.json',
};

class FakeTerminal extends PassThrough {
  readonly isTTY = true;
  readonly setRawMode = vi.fn();
}

function createTerminal() {
  const input = new FakeTerminal();
  const written: string[] = [];
  const output = new Writable({
    write(chunk, _encoding, done) {
      written.push(String(chunk));
      done();
    },
  });
  return { input, output, screen: () => written.join('') };
}

describe('HiddenValuePrompt', () => {
  it('Should_ReturnTheValueWithoutShowingIt_When_ItIsTyped', async () => {
    // Arrange
    const { input, output, screen } = createTerminal();
    input.write('fake-value\r');

    // Act
    const actual = await askHiddenValue(SECRET, { input, output });

    // Assert
    expect(actual).toBe('fake-value');
    expect(screen()).toBe('Value for API_KEY (hidden): \n');
  });

  it('Should_GiveTheTerminalBack_When_TheValueIsRead', async () => {
    // Arrange
    const { input, output } = createTerminal();
    input.write('fake-value\r');

    // Act
    await askHiddenValue(SECRET, { input, output });

    // Assert
    expect(input.setRawMode.mock.calls).toEqual([[true], [false]]);
    expect(input.isPaused()).toBe(true);
    expect(input.listenerCount('data')).toBe(0);
  });

  it('Should_JoinTheBytesOfACharacter_When_TheyArriveApart', async () => {
    // Arrange
    const { input, output } = createTerminal();
    const [first, ...rest] = Buffer.from('é\r');
    input.write(Buffer.from([first]));
    setTimeout(() => input.write(Buffer.from(rest)), 5);

    // Act
    const actual = await askHiddenValue(SECRET, { input, output });

    // Assert
    expect(actual).toBe('é');
  });

  it('Should_Reject_When_TheAnswerIsEmpty', async () => {
    // Arrange
    const { input, output } = createTerminal();
    input.write('\r');

    // Act
    const action = askHiddenValue(SECRET, { input, output });

    // Assert
    await expect(action).rejects.toThrow(
      new InvalidArgumentError('No value was entered. Nothing was pushed.'),
    );
  });

  it('Should_RejectWithoutTheValue_When_SeveralLinesArePasted', async () => {
    // Arrange
    const { input, output } = createTerminal();
    input.write('fake-first\r');
    setTimeout(() => input.write('fake-second\r'), 20);

    // Act
    const action = askHiddenValue(SECRET, { input, output });

    // Assert
    await expect(action).rejects.toThrow(
      new InvalidArgumentError(
        [
          'The value has more than one line. Nothing was pushed. To push it:',
          '  1. Make sure envilder.json has the entry "API_KEY": "/fake/key".',
          '  2. Add API_KEY to your .env file, with the value in double quotes.',
          '  3. Run envilder --push with the same options, without --key and --secret-path.',
        ].join('\n'),
      ),
    );
  });

  it('Should_Reject_When_APasteEndsInTheMiddleOfACharacter', async () => {
    // Arrange
    const { input, output } = createTerminal();
    const [firstByte] = Buffer.from('é');
    input.write(Buffer.from([...Buffer.from('fake-first\r'), firstByte]));

    // Act
    const action = askHiddenValue(SECRET, { input, output });

    // Assert
    await expect(action).rejects.toThrow('The value has more than one line.');
  });

  it('Should_ExitAsInterrupted_When_ReadingFailsAfterEnter', async () => {
    // Arrange
    const { input, output } = createTerminal();
    input.write('fake-value\r');
    setTimeout(() => input.emit('error', new Error('fake read error')), 20);

    // Act
    const action = askHiddenValue(SECRET, { input, output });

    // Assert
    await expect(action).rejects.toEqual(new SilentExitError(130));
  });

  it('Should_ExitAsInterrupted_When_CtrlCIsPressed', async () => {
    // Arrange
    const { input, output, screen } = createTerminal();
    input.write('fake\x03');

    // Act
    const action = askHiddenValue(SECRET, { input, output });

    // Assert
    await expect(action).rejects.toEqual(new SilentExitError(130));
    expect(screen()).toBe(
      'Value for API_KEY (hidden): \nCancelled. Nothing was pushed.\n',
    );
  });

  it('Should_ExitAsInterrupted_When_TheTerminalCloses', async () => {
    // Arrange
    const { input, output } = createTerminal();
    input.end('fake');

    // Act
    const action = askHiddenValue(SECRET, { input, output });

    // Assert
    await expect(action).rejects.toEqual(new SilentExitError(130));
  });

  it.each([
    {
      name: 'BothAreTerminals',
      stdin: true,
      stderr: true,
      ci: undefined,
      expected: true,
    },
    { name: 'CiIsEmpty', stdin: true, stderr: true, ci: '', expected: true },
    {
      name: 'StdinIsPiped',
      stdin: false,
      stderr: true,
      ci: undefined,
      expected: false,
    },
    {
      name: 'StderrIsPiped',
      stdin: true,
      stderr: false,
      ci: undefined,
      expected: false,
    },
    {
      name: 'CiHasATerminal',
      stdin: true,
      stderr: true,
      ci: 'true',
      expected: false,
    },
  ])(
    'Should_DecideIfItCanAsk_When_$name',
    ({ stdin, stderr, ci, expected }) => {
      // Act
      const actual = canAskForValue({
        stdin: { isTTY: stdin },
        stderr: { isTTY: stderr },
        env: { CI: ci },
      });

      // Assert
      expect(actual).toBe(expected);
    },
  );
});
