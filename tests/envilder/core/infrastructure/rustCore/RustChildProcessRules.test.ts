import { describe, expect, it } from 'vitest';
import { RustChildProcessRules } from '../../../../../src/envilder/core/infrastructure/rustCore/RustChildProcessRules';

const posixSignalNumbers: Partial<Record<NodeJS.Signals, number>> = {
  SIGKILL: 9,
  SIGTERM: 15,
};

function signalNumber(signal: NodeJS.Signals): number {
  return posixSignalNumbers[signal] ?? 0;
}

describe('RustChildProcessRules', () => {
  const sut = new RustChildProcessRules();

  it('Should_InheritParentEnvironment_When_ChildStarts', () => {
    // Arrange
    const inherited = { HOME: '/home/dev', PATH: '/usr/bin', NODE_ENV: 'test' };
    const resolved = { DB_URL: 'fake-db-url', API_KEY: 'key-value' };

    // Act
    const actual = sut.composeEnvironment(inherited, resolved, 'linux');

    // Assert
    expect(actual.env).toEqual({
      HOME: '/home/dev',
      PATH: '/usr/bin',
      NODE_ENV: 'test',
      DB_URL: 'fake-db-url',
      API_KEY: 'key-value',
    });
    expect(actual.overridden).toEqual([]);
  });

  it('Should_OverrideInheritedVariable_When_MapDeclaresSameName', () => {
    // Arrange
    const inherited = { API_KEY: 'from-shell', HOME: '/home/dev' };
    const resolved = { API_KEY: 'from-provider' };

    // Act
    const actual = sut.composeEnvironment(inherited, resolved, 'linux');

    // Assert
    expect(actual.env.API_KEY).toBe('from-provider');
    expect(actual.env.HOME).toBe('/home/dev');
    expect(actual.overridden).toEqual(['API_KEY']);
  });

  it('Should_MergeNamesCaseInsensitively_When_RunningOnWindows', () => {
    // Arrange
    const inherited = { Path: 'C:\\Windows', SystemRoot: 'C:\\Windows' };
    const resolved = { PATH: 'C:\\mapped' };

    // Act
    const actual = sut.composeEnvironment(inherited, resolved, 'win32');

    // Assert
    const pathEntries = Object.entries(actual.env).filter(
      ([name]) => name.toUpperCase() === 'PATH',
    );
    expect(pathEntries).toEqual([['PATH', 'C:\\mapped']]);
    expect(actual.env.SystemRoot).toBe('C:\\Windows');
    expect(actual.overridden).toEqual(['Path']);
  });

  it('Should_KeepNamesThatDifferOnlyByCase_When_RunningOnPosix', () => {
    // Arrange
    const inherited = { Path: '/inherited' };
    const resolved = { PATH: '/mapped' };

    // Act
    const actual = sut.composeEnvironment(inherited, resolved, 'linux');

    // Assert
    expect(actual.env).toEqual({ Path: '/inherited', PATH: '/mapped' });
    expect(actual.overridden).toEqual([]);
  });

  it('Should_DropUndefinedInheritedValues_When_ComposingEnvironment', () => {
    // Arrange
    const inherited = { DEFINED: 'yes', MISSING: undefined };
    const resolved = { DB_URL: 'fake-db-url' };

    // Act
    const actual = sut.composeEnvironment(inherited, resolved, 'linux');

    // Assert
    expect(Object.keys(actual.env).sort()).toEqual(['DB_URL', 'DEFINED']);
  });

  it('Should_PassValueByteForByte_When_ValueIsMultiline', () => {
    // Arrange
    const pem =
      '-----BEGIN FAKE TEST BLOCK-----\nMIIEvQIBADANBg\r\nkqhkiG9w0BAQEF\n-----END FAKE TEST BLOCK-----\n';
    const special = `a=b "quoted" 'single' #hash $DB_URL \\back ñ 日本 \u{1F512}`;
    const resolved = { PEM_KEY: pem, SPECIAL: special };

    // Act
    const actual = sut.composeEnvironment({}, resolved, 'linux');

    // Assert
    expect(actual.env.PEM_KEY).toBe(pem);
    expect(actual.env.SPECIAL).toBe(special);
  });

  it('Should_NotMutateInputs_When_ComposingEnvironment', () => {
    // Arrange
    const inherited = { API_KEY: 'from-shell', HOME: '/home/dev' };
    const resolved = { API_KEY: 'from-provider', DB_URL: 'fake-db-url' };
    const inheritedSnapshot = { ...inherited };
    const resolvedSnapshot = { ...resolved };

    // Act
    sut.composeEnvironment(inherited, resolved, 'win32');

    // Assert
    expect(inherited).toEqual(inheritedSnapshot);
    expect(resolved).toEqual(resolvedSnapshot);
  });

  it.each([
    ['Linux', 'linux'],
    ['Win32', 'win32'],
  ])(
    'Should_KeepInheritedProtoVariable_When_ComposingEnvironmentOn%s',
    (_name, platform) => {
      // Arrange
      const inherited: Record<string, string | undefined> = {
        HOME: '/home/dev',
      };
      Object.defineProperty(inherited, '__proto__', {
        value: 'proto-value',
        enumerable: true,
        writable: true,
        configurable: true,
      });

      // Act
      const actual = sut.composeEnvironment(
        inherited,
        { DB_URL: 'fake-db-url' },
        platform,
      );

      // Assert
      expect(Object.hasOwn(actual.env, '__proto__')).toBe(true);
      expect(
        Object.getOwnPropertyDescriptor(actual.env, '__proto__')?.value,
      ).toBe('proto-value');
      expect(actual.env.HOME).toBe('/home/dev');
      expect(actual.env.DB_URL).toBe('fake-db-url');
      expect(actual.overridden).toEqual([]);
    },
  );

  it.each([
    [0, 0],
    [1, 1],
    [3, 3],
    [255, 255],
  ])(
    'Should_PropagateChildExitCode_When_ChildExitsWithCode%i',
    (code, expected) => {
      // Act
      const actual = sut.exitCode({ code, signal: null }, signalNumber);

      // Assert
      expect(actual).toBe(expected);
    },
  );

  it.each([
    ['Sigkill', 'SIGKILL', 137],
    ['Sigterm', 'SIGTERM', 143],
  ] as const)(
    'Should_ExitWith128PlusSignal_When_ChildIsKilledBy%s',
    (_name, signal, expected) => {
      // Act
      const actual = sut.exitCode({ code: null, signal }, signalNumber);

      // Assert
      expect(actual).toBe(expected);
    },
  );

  it('Should_KeepAWindowsExitCode_When_ItExceedsSigned32Bits', () => {
    // Act
    const actual = sut.exitCode(
      { code: 3_221_225_786, signal: null },
      signalNumber,
    );

    // Assert
    expect(actual).toBe(3_221_225_786);
  });
});
