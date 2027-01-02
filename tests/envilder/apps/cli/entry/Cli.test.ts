import { existsSync } from 'node:fs';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { PassThrough } from 'node:stream';
import { Command } from 'commander';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { main } from '../../../../../src/envilder/apps/cli/entry/Cli';
import { SilentExitError } from '../../../../../src/envilder/apps/cli/errors/SilentExitError';
import { Startup } from '../../../../../src/envilder/apps/cli/Startup';
import { DispatchActionCommand } from '../../../../../src/envilder/core/application/dispatch/DispatchActionCommand';
import { DispatchActionCommandHandler } from '../../../../../src/envilder/core/application/dispatch/DispatchActionCommandHandler';
import { InvalidArgumentError } from '../../../../../src/envilder/core/domain/errors/DomainErrors';
import { OperationMode } from '../../../../../src/envilder/core/domain/OperationMode';
import { AwsSsmSecretProvider } from '../../../../../src/envilder/core/infrastructure/aws/AwsSsmSecretProvider';
import { ConsoleLogger } from '../../../../../src/envilder/core/infrastructure/logger/ConsoleLogger';
import { readMapFileConfig } from '../../../../../src/envilder/core/infrastructure/variableStore/FileVariableStore';

vi.mock(
  '../../../../../src/envilder/core/infrastructure/variableStore/FileVariableStore',
  async () => {
    const actual = await vi.importActual(
      '../../../../../src/envilder/core/infrastructure/variableStore/FileVariableStore',
    );
    return {
      ...(actual as object),
      readMapFileConfig: vi.fn().mockResolvedValue({}),
    };
  },
);

vi.mock('node:fs', async () => {
  const actual = await vi.importActual('node:fs');
  return {
    ...(actual as object),
    existsSync: vi.fn().mockReturnValue(true),
  };
});

function patchWithMocks() {
  const mockCommandHandler = {
    handleCommand: vi.fn().mockResolvedValue(undefined),
  };

  vi.spyOn(
    DispatchActionCommandHandler.prototype,
    'handleCommand',
  ).mockImplementation(mockCommandHandler.handleCommand);

  return { mockCommandHandler };
}

const REQUIRED_OPTIONS =
  'Single-secret push requires non-empty --key, --value, and --secret-path.';

const WINDOWS_PATH =
  'Invalid --secret-path value: it is a Windows path. Nothing was pushed.';

function fakeTerminal(): PassThrough {
  return Object.assign(new PassThrough(), {
    isTTY: true,
    setRawMode: vi.fn(),
  });
}

describe('Cli', () => {
  const testProfile = 'test-profile';
  const incompleteSingleSecretOptions = [
    { name: 'KeyOnly', options: ['--key', 'API_KEY'] },
    { name: 'ValueOnly', options: ['--value', 'secret'] },
    { name: 'SecretPathOnly', options: ['--secret-path', '/my/path'] },
    {
      name: 'KeyAndValue',
      options: ['--key', 'API_KEY', '--value', 'secret'],
    },
    {
      name: 'KeyAndSecretPath',
      options: ['--key', 'API_KEY', '--secret-path', '/my/path'],
    },
    {
      name: 'ValueAndSecretPath',
      options: ['--value', 'secret', '--secret-path', '/my/path'],
    },
    {
      name: 'EmptyKey',
      options: ['--key', '', '--value', 'secret', '--secret-path', '/my/path'],
    },
    {
      name: 'EmptyValue',
      options: ['--key', 'API_KEY', '--value', '', '--secret-path', '/my/path'],
    },
    {
      name: 'EmptySecretPath',
      options: ['--key', 'API_KEY', '--value', 'secret', '--secret-path', ''],
    },
    {
      name: 'EmptySsmPathAlias',
      options: ['--ssm-path', ''],
    },
    {
      name: 'EmptySsmPathAliasWithKeyAndValue',
      options: ['--key', 'API_KEY', '--value', 'secret', '--ssm-path', ''],
    },
  ] as const;
  const pushModes = [
    { name: 'WithoutPush', options: [] },
    { name: 'WithPush', options: ['--push'] },
  ] as const;
  const incompleteSingleSecretCases = incompleteSingleSecretOptions.flatMap(
    ({ name, options }) =>
      pushModes.map(
        ({ name: pushMode, options: pushOptions }) =>
          [
            `${name}And${pushMode}SingleSecretOptionsAreIncomplete`,
            [...pushOptions, ...options],
          ] as const,
      ),
  );
  let mocks: ReturnType<typeof patchWithMocks>;

  beforeEach(async () => {
    mocks = patchWithMocks();
    const { existsSync } = await import('node:fs');
    vi.mocked(existsSync).mockReset();
    vi.mocked(existsSync).mockReturnValue(true);
    const { readMapFileConfig } = await import(
      '../../../../../src/envilder/core/infrastructure/variableStore/FileVariableStore'
    );
    vi.mocked(readMapFileConfig).mockReset();
    vi.mocked(readMapFileConfig).mockResolvedValue({});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('Should_UseInjectedMocksAndCallRun_When_CliIsInvoked', async () => {
    // Arrange
    process.argv = [
      'node',
      'cli.js',
      '--map',
      'map.json',
      '--envfile',
      '.env',
      '--profile',
      testProfile,
    ];

    const mockCommand = {
      map: 'map.json',
      envfile: '.env',
      profile: testProfile,
    };
    vi.spyOn(DispatchActionCommand, 'fromCliOptions').mockReturnValue(
      mockCommand as unknown as DispatchActionCommand,
    );

    // Act
    await main();

    // Assert
    expect(mocks.mockCommandHandler.handleCommand).toHaveBeenCalledWith(
      mockCommand,
    );
    expect(mocks.mockCommandHandler.handleCommand).toHaveBeenCalledTimes(1);
  });

  it('Should_ThrowError_When_ArgumentsAreInvalid', async () => {
    // Arrange
    process.argv = [
      'node',
      'cli.js',
      '--map',
      // missing map file argument
      '--envfile',
      // missing envfile argument
    ];

    vi.spyOn(Command.prototype, 'parseAsync').mockImplementation(async () => {
      throw new Error('Missing required arguments: --map and --envfile');
    });

    // Act
    const act = () => main();

    // Assert
    await expect(act).rejects.toThrow('Missing required arguments');
  });

  it('Should_CreateExportToEnvCommand_When_OptionsAreProvided', () => {
    // Arrange
    const options = {
      map: 'map.json',
      envfile: '.env',
      profile: 'default',
    };

    // Act
    const exportCommand = DispatchActionCommand.fromCliOptions(options);

    // Assert
    expect(exportCommand.mode).toBe(OperationMode.PULL_SECRETS_TO_ENV);
    expect(exportCommand.map).toBe('map.json');
    expect(exportCommand.envfile).toBe('.env');
  });

  it('Should_PushEnvCommand_When_OptionsAreProvided', () => {
    // Arrange
    const options = {
      map: 'map.json',
      envfile: '.env',
      push: true,
    };

    // Act
    const importCommand = DispatchActionCommand.fromCliOptions(options);

    // Assert
    expect(importCommand.mode).toBe(OperationMode.PUSH_ENV_TO_SECRETS);
  });

  it('Should_CreateSinglePushCommand_When_OptionsAreProvided', () => {
    // Arrange
    const options = {
      key: 'API_KEY',
      value: 'secret123',
      secretPath: '/my/path',
    };

    // Act
    const pushCommand = DispatchActionCommand.fromCliOptions(options);

    // Assert
    expect(pushCommand.mode).toBe(OperationMode.PUSH_SINGLE);
    expect(pushCommand.key).toBe('API_KEY');
    expect(pushCommand.value).toBe('secret123');
    expect(pushCommand.secretPath).toBe('/my/path');
  });

  it.each(incompleteSingleSecretCases)(
    'Should_ThrowInvalidArgumentError_When_%s',
    async (_scenarioName, options) => {
      // Arrange
      const { existsSync } = await import('node:fs');
      process.argv = ['node', 'cli.js', ...options, '--envfile', ' '];

      // Act
      const actual = await main().catch((error: unknown) => error);

      // Assert
      expect(actual).toBeInstanceOf(InvalidArgumentError);
      expect(existsSync).not.toHaveBeenCalled();
      expect(mocks.mockCommandHandler.handleCommand).not.toHaveBeenCalled();
      expect(actual).not.toMatchObject({
        message: expect.stringContaining('Invalid --envfile value'),
      });
    },
  );

  it('Should_UseDefaultMapFile_When_MapOptionIsOmittedAndEnvilderJsonExists', async () => {
    // Arrange
    const { existsSync } = await import('node:fs');
    vi.mocked(existsSync).mockReturnValue(true);

    process.argv = ['node', 'cli.js', '--envfile', '.env'];

    const fromCliOptionsSpy = vi.spyOn(DispatchActionCommand, 'fromCliOptions');

    // Act
    await main();

    // Assert
    expect(fromCliOptionsSpy).toHaveBeenCalledWith(
      expect.objectContaining({ map: 'envilder.json' }),
    );
  });

  it('Should_ThrowInvalidArgumentError_When_MapOptionIsOmittedAndEnvilderJsonDoesNotExist', async () => {
    // Arrange
    const { existsSync } = await import('node:fs');
    vi.mocked(existsSync).mockReturnValue(false);

    process.argv = ['node', 'cli.js'];

    // Act
    const act = () => main();

    // Assert
    await expect(act).rejects.toBeInstanceOf(InvalidArgumentError);
  });

  it('Should_UseDefaultEnvfile_When_EnvfileOptionIsOmitted', async () => {
    // Arrange
    const { existsSync } = await import('node:fs');
    vi.mocked(existsSync).mockReturnValue(true);

    process.argv = ['node', 'cli.js', '--map', 'map.json'];

    const fromCliOptionsSpy = vi.spyOn(DispatchActionCommand, 'fromCliOptions');

    // Act
    await main();

    // Assert
    expect(fromCliOptionsSpy).toHaveBeenCalledWith(
      expect.objectContaining({ envfile: '.env' }),
    );
  });

  it('Should_ThrowInvalidArgumentError_When_MapOptionIsEmptyString', async () => {
    // Arrange
    process.argv = ['node', 'cli.js', '--map', '   ', '--envfile', '.env'];

    // Act
    const act = () => main();

    // Assert
    await expect(act).rejects.toBeInstanceOf(InvalidArgumentError);
  });

  it('Should_ThrowInvalidArgumentError_When_EnvfileOptionIsEmptyString', async () => {
    // Arrange
    process.argv = ['node', 'cli.js', '--map', 'map.json', '--envfile', '   '];

    // Act
    const act = () => main();

    // Assert
    await expect(act).rejects.toBeInstanceOf(InvalidArgumentError);
  });

  it('Should_NotRequireMapFile_When_PushSingleAndEnvilderJsonDoesNotExist', async () => {
    // Arrange
    const { existsSync } = await import('node:fs');
    vi.mocked(existsSync).mockReturnValue(false);

    process.argv = [
      'node',
      'cli.js',
      '--push',
      '--key',
      'API_KEY',
      '--value',
      'secret',
      '--secret-path',
      '/my/path',
    ];

    // Act
    await main();

    // Assert
    expect(mocks.mockCommandHandler.handleCommand).toHaveBeenCalledWith(
      expect.objectContaining({ mode: OperationMode.PUSH_SINGLE }),
    );
  });

  it('Should_ApplyDefaultMapConfig_When_PushSingleAndEnvilderJsonExists', async () => {
    // Arrange
    const { existsSync } = await import('node:fs');
    vi.mocked(existsSync).mockReturnValue(true);
    const { readMapFileConfig } = await import(
      '../../../../../src/envilder/core/infrastructure/variableStore/FileVariableStore'
    );
    vi.mocked(readMapFileConfig).mockResolvedValue({
      provider: 'azure',
      vaultUrl: 'https://test.vault.azure.net',
    });
    const infraSpy = vi.spyOn(Startup.prototype, 'configureInfrastructure');

    process.argv = [
      'node',
      'cli.js',
      '--push',
      '--key',
      'API_KEY',
      '--value',
      'secret',
      '--secret-path',
      '/my/path',
    ];

    // Act
    await main();

    // Assert
    expect(infraSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        provider: 'azure',
        vaultUrl: 'https://test.vault.azure.net',
      }),
    );
  });

  it('Should_LogNormalizedAwsProviderWithoutVaultUrl_When_PushSingleUsesAwsConfig', async () => {
    // Arrange
    const { readMapFileConfig } = await import(
      '../../../../../src/envilder/core/infrastructure/variableStore/FileVariableStore'
    );
    vi.mocked(readMapFileConfig).mockResolvedValue({
      provider: 'AWS',
      vaultUrl: 'https://test.vault.azure.net',
    });
    const loggerSpy = vi
      .spyOn(ConsoleLogger.prototype, 'info')
      .mockImplementation(vi.fn());
    process.argv = [
      'node',
      'cli.js',
      '--map',
      'map.json',
      '--key',
      'API_KEY',
      '--value',
      'secret',
      '--secret-path',
      '/my/path',
    ];

    // Act
    await main();

    // Assert
    expect(loggerSpy).toHaveBeenCalledWith(
      'Using configuration from map.json: provider=aws',
    );
  });
  it('Should_LogProviderWithoutVault_When_PushSingleVaultUrlIsMalformed', async () => {
    // Arrange
    const { readMapFileConfig } = await import(
      '../../../../../src/envilder/core/infrastructure/variableStore/FileVariableStore'
    );
    vi.mocked(readMapFileConfig).mockResolvedValue({
      provider: 'azure',
      vaultUrl: 'not-a-url',
    });
    const loggerSpy = vi
      .spyOn(ConsoleLogger.prototype, 'info')
      .mockImplementation(vi.fn());
    process.argv = [
      'node',
      'cli.js',
      '--map',
      'map.json',
      '--key',
      'API_KEY',
      '--value',
      'secret',
      '--secret-path',
      '/my/path',
    ];

    // Act
    await main();

    // Assert
    expect(loggerSpy).toHaveBeenCalledWith(
      'Using configuration from map.json: provider=azure',
    );
  });

  it('Should_LogOnlyVaultOrigin_When_PushSingleUsesAzureConfig', async () => {
    // Arrange
    const vaultUrl =
      'https://user:placeholder-password@my-vault.vault.azure.net/non-secret-path?sig=placeholder-signature#fragment';
    const { readMapFileConfig } = await import(
      '../../../../../src/envilder/core/infrastructure/variableStore/FileVariableStore'
    );
    vi.mocked(readMapFileConfig).mockResolvedValue({
      provider: 'azure',
      vaultUrl,
    });
    const loggerSpy = vi
      .spyOn(ConsoleLogger.prototype, 'info')
      .mockImplementation(vi.fn());
    process.argv = [
      'node',
      'cli.js',
      '--map',
      'map.json',
      '--key',
      'API_KEY',
      '--value',
      'secret',
      '--secret-path',
      '/my/path',
    ];

    // Act
    await main();

    // Assert
    const loggedMessages = loggerSpy.mock.calls
      .map(([message]) => message)
      .join('\n');
    expect(loggedMessages).toContain(
      'Using configuration from map.json: provider=azure, vault=https://my-vault.vault.azure.net',
    );
    expect(loggedMessages).not.toContain('user');
    expect(loggedMessages).not.toContain('placeholder-password');
    expect(loggedMessages).not.toContain('non-secret-path');
    expect(loggedMessages).not.toContain('sig=');
    expect(loggedMessages).not.toContain('placeholder-signature');
    expect(loggedMessages).not.toContain('fragment');
  });

  describe('single-secret push map file', () => {
    const pushSingleArgs = [
      '--key',
      'API_KEY',
      '--value',
      'secret',
      '--secret-path',
      '/my/path',
    ];

    async function mockFileExists(exists: boolean) {
      const { existsSync } = await import('node:fs');
      vi.mocked(existsSync).mockReturnValue(exists);
    }

    async function mockedReadMapFileConfig() {
      const { readMapFileConfig } = await import(
        '../../../../../src/envilder/core/infrastructure/variableStore/FileVariableStore'
      );
      return vi.mocked(readMapFileConfig);
    }

    it('Should_TargetDefaultEnvilderJson_When_PushSingleHasNoMapAndFileDoesNotExist', async () => {
      // Arrange
      await mockFileExists(false);
      const readMapFileConfig = await mockedReadMapFileConfig();
      process.argv = ['node', 'cli.js', ...pushSingleArgs];
      const fromCliOptionsSpy = vi.spyOn(
        DispatchActionCommand,
        'fromCliOptions',
      );

      // Act
      await main();

      // Assert
      expect(fromCliOptionsSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          map: 'envilder.json',
          mapTarget: { provider: 'aws' },
        }),
      );
      expect(readMapFileConfig).not.toHaveBeenCalled();
    });

    it('Should_CreateExplicitMap_When_PushSingleMapDoesNotExist', async () => {
      // Arrange
      await mockFileExists(false);
      const readMapFileConfig = await mockedReadMapFileConfig();
      process.argv = [
        'node',
        'cli.js',
        '--map',
        'new-map.json',
        ...pushSingleArgs,
      ];
      const fromCliOptionsSpy = vi.spyOn(
        DispatchActionCommand,
        'fromCliOptions',
      );

      // Act
      await main();

      // Assert
      expect(fromCliOptionsSpy).toHaveBeenCalledWith(
        expect.objectContaining({ map: 'new-map.json' }),
      );
      expect(readMapFileConfig).not.toHaveBeenCalled();
    });

    it('Should_ReadExistingMapConfig_When_PushSingleMapExists', async () => {
      // Arrange
      await mockFileExists(true);
      const readMapFileConfig = await mockedReadMapFileConfig();
      readMapFileConfig.mockResolvedValue({
        provider: 'azure',
        vaultUrl: 'https://test.vault.azure.net',
      });
      process.argv = ['node', 'cli.js', ...pushSingleArgs];
      const fromCliOptionsSpy = vi.spyOn(
        DispatchActionCommand,
        'fromCliOptions',
      );

      // Act
      await main();

      // Assert
      expect(readMapFileConfig).toHaveBeenCalledWith('envilder.json');
      expect(fromCliOptionsSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          mapTarget: {
            provider: 'azure',
            vaultUrl: 'https://test.vault.azure.net',
          },
        }),
      );
    });

    it('Should_LetFlagsOverrideMapConfigInTarget_When_PushSingleHasProviderFlags', async () => {
      // Arrange
      await mockFileExists(true);
      const readMapFileConfig = await mockedReadMapFileConfig();
      readMapFileConfig.mockResolvedValue({ provider: 'aws' });
      process.argv = [
        'node',
        'cli.js',
        '--provider',
        'azure',
        '--vault-url',
        'https://flag.vault.azure.net',
        ...pushSingleArgs,
      ];
      const fromCliOptionsSpy = vi.spyOn(
        DispatchActionCommand,
        'fromCliOptions',
      );

      // Act
      await main();

      // Assert
      expect(fromCliOptionsSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          mapTarget: {
            provider: 'azure',
            vaultUrl: 'https://flag.vault.azure.net',
          },
        }),
      );
    });

    it('Should_NotIncludeProfileInTarget_When_PushSingleUsesProfile', async () => {
      // Arrange
      await mockFileExists(false);
      process.argv = [
        'node',
        'cli.js',
        '--profile',
        testProfile,
        ...pushSingleArgs,
      ];
      const fromCliOptionsSpy = vi.spyOn(
        DispatchActionCommand,
        'fromCliOptions',
      );

      // Act
      await main();

      // Assert
      expect(fromCliOptionsSpy).toHaveBeenCalledWith(
        expect.objectContaining({ mapTarget: { provider: 'aws' } }),
      );
    });

    it('Should_IgnoreMapFileEntirely_When_NoMapUpdateIsGiven', async () => {
      // Arrange
      await mockFileExists(true);
      const readMapFileConfig = await mockedReadMapFileConfig();
      readMapFileConfig.mockResolvedValue({
        provider: 'azure',
        vaultUrl: 'https://test.vault.azure.net',
      });
      const infraSpy = vi.spyOn(Startup.prototype, 'configureInfrastructure');
      process.argv = [
        'node',
        'cli.js',
        '--map',
        'map.json',
        '--no-map-update',
        ...pushSingleArgs,
      ];
      const fromCliOptionsSpy = vi.spyOn(
        DispatchActionCommand,
        'fromCliOptions',
      );

      // Act
      await main();

      // Assert
      expect(readMapFileConfig).not.toHaveBeenCalled();
      expect(infraSpy).toHaveBeenCalledWith({});
      expect(fromCliOptionsSpy.mock.calls[0][0].map).toBeUndefined();
      expect(fromCliOptionsSpy.mock.calls[0][0].mapTarget).toBeUndefined();
    });

    it('Should_UseFlagsOnly_When_NoMapUpdateAndProviderFlagsAreGiven', async () => {
      // Arrange
      await mockFileExists(true);
      const infraSpy = vi.spyOn(Startup.prototype, 'configureInfrastructure');
      process.argv = [
        'node',
        'cli.js',
        '--no-map-update',
        '--provider',
        'azure',
        '--vault-url',
        'https://flag.vault.azure.net',
        ...pushSingleArgs,
      ];

      // Act
      await main();

      // Assert
      expect(infraSpy).toHaveBeenCalledWith({
        provider: 'azure',
        vaultUrl: 'https://flag.vault.azure.net',
      });
    });

    it('Should_StillReadMapFile_When_NoMapUpdateIsGivenOutsideSinglePush', async () => {
      // Arrange
      await mockFileExists(true);
      const readMapFileConfig = await mockedReadMapFileConfig();
      process.argv = [
        'node',
        'cli.js',
        '--map',
        'map.json',
        '--envfile',
        '.env',
        '--no-map-update',
      ];

      // Act
      await main();

      // Assert
      expect(readMapFileConfig).toHaveBeenCalledWith('map.json');
    });

    it('Should_ThrowInvalidArgumentError_When_PushSingleMapIsEmptyString', async () => {
      // Arrange
      process.argv = ['node', 'cli.js', '--map', '   ', ...pushSingleArgs];

      // Act
      const act = () => main();

      // Assert
      await expect(act).rejects.toBeInstanceOf(InvalidArgumentError);
    });
  });
});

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
    const fileSystem =
      await vi.importActual<typeof import('node:fs')>('node:fs');
    vi.mocked(existsSync).mockImplementation(fileSystem.existsSync);
    const variableStore = await vi.importActual<
      typeof import('../../../../../src/envilder/core/infrastructure/variableStore/FileVariableStore')
    >(
      '../../../../../src/envilder/core/infrastructure/variableStore/FileVariableStore',
    );
    vi.mocked(readMapFileConfig).mockImplementation(
      variableStore.readMapFileConfig,
    );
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

  it.each([
    {
      name: 'TheValueIsGiven',
      options: [
        '--key=A',
        '--value=fake',
        '--secret-path=C:/Program Files/Git/app/a',
      ],
    },
    {
      name: 'TheValueIsLeftOut',
      options: ['--key=A', '--secret-path=C:/Program Files/Git/app/a'],
    },
    {
      name: 'TheDeprecatedAliasIsUsed',
      options: ['--key=A', '--value=fake', '--ssm-path=D:/app/a'],
    },
  ])('Should_RejectAWindowsSecretPath_When_$name', async ({ options }) => {
    // Act
    const action = run(options);

    // Assert
    await expect(action).rejects.toThrow(WINDOWS_PATH);
    expect(screen).toEqual([]);
    expect(setSecret).not.toHaveBeenCalled();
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
