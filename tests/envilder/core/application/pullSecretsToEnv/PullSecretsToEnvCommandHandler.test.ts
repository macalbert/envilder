import { beforeEach, describe, expect, it, type Mock, vi } from 'vitest';
import { PullSecretsToEnvCommand } from '../../../../../src/envilder/core/application/pullSecretsToEnv/PullSecretsToEnvCommand';
import { PullSecretsToEnvCommandHandler } from '../../../../../src/envilder/core/application/pullSecretsToEnv/PullSecretsToEnvCommandHandler';
import { EnvironmentVariable } from '../../../../../src/envilder/core/domain/EnvironmentVariable';
import {
  ExpiredCredentialsError,
  InvalidArgumentError,
  SecretsFetchError,
  SsoSessionExpiredError,
} from '../../../../../src/envilder/core/domain/errors/DomainErrors';
import type { ILogger } from '../../../../../src/envilder/core/domain/ports/ILogger';
import type { ISecretMasker } from '../../../../../src/envilder/core/domain/ports/ISecretMasker';
import type { ISecretProvider } from '../../../../../src/envilder/core/domain/ports/ISecretProvider';
import type { IVariableStore } from '../../../../../src/envilder/core/domain/ports/IVariableStore';
import { RustSecretResolutionRules } from '../../../../../src/envilder/core/infrastructure/rustCore/RustSecretResolutionRules';

const ANSI_PATTERN = new RegExp(`${String.fromCharCode(27)}\\[[0-9;]*m`, 'g');

function strip(value: unknown): string {
  return String(value).replace(ANSI_PATTERN, '');
}

function loggedLines(mock: Mock): string[] {
  return mock.mock.calls.map((call) => strip(call[0]));
}

const testValues: Record<string, string> = {
  '/path/to/ssm/email': 'mockedEmail@example.com',
  '/path/to/ssm/password': 'mockedPassword',
  '/path/to/ssm/password_no_value': '',
};

describe('PullSecretsToEnvCommandHandler', () => {
  let mockSecretProvider: ISecretProvider;
  let mockEnvFileManager: IVariableStore & {
    getMapping: Mock;
    getEnvironment: Mock;
    saveEnvironment: Mock;
  };
  let mockLogger: ILogger & { info: Mock; warn: Mock; error: Mock };
  let mockSecretMasker: ISecretMasker & { mask: Mock; flush: Mock };
  let sut: PullSecretsToEnvCommandHandler;

  const mockMapPath = './tests/envilder.json';
  const mockEnvFilePath = './tests/env-file.env';

  beforeEach(() => {
    mockSecretProvider = {
      getSecret: vi.fn(async (name: string): Promise<string | undefined> => {
        if (Object.hasOwn(testValues, name)) {
          return testValues[name];
        }
        throw new Error(`ParameterNotFound: ${name}`);
      }),
      setSecret: vi.fn(),
    };

    mockEnvFileManager = {
      getMapping: vi.fn().mockResolvedValue({} as Record<string, string>),
      getEnvironment: vi.fn().mockResolvedValue({} as Record<string, string>),
      saveEnvironment: vi.fn().mockImplementation(() => Promise.resolve()),
      getParsedMapping: vi
        .fn()
        .mockResolvedValue({ variables: {}, config: {} }),
    };

    mockLogger = {
      info: vi.fn(),
      warn: vi.fn(),
      error: vi.fn(),
    };
    mockSecretMasker = {
      mask: vi.fn(),
      flush: vi.fn().mockResolvedValue(undefined),
    };

    sut = new PullSecretsToEnvCommandHandler(
      mockSecretProvider,
      mockEnvFileManager,
      mockLogger,
      mockSecretMasker,
      new RustSecretResolutionRules(),
    );
  });

  it('Should_GenerateEnvFileFromSecrets_When_ValidSecretsAreProvided', async () => {
    // Arrange
    const paramMapContent = {
      NEXT_PUBLIC_CREDENTIAL_EMAIL: '/path/to/ssm/email',
      NEXT_PUBLIC_CREDENTIAL_PASSWORD: '/path/to/ssm/password',
    };
    mockEnvFileManager.getMapping.mockResolvedValue(paramMapContent);
    mockEnvFileManager.getEnvironment.mockResolvedValue({});
    const command = PullSecretsToEnvCommand.create(
      mockMapPath,
      mockEnvFilePath,
    );

    // Act
    await sut.handle(command);

    // Assert
    expect(mockEnvFileManager.getMapping).toHaveBeenCalledWith(mockMapPath);
    expect(mockEnvFileManager.getEnvironment).toHaveBeenCalledWith(
      mockEnvFilePath,
    );
    expect(mockSecretProvider.getSecret).toHaveBeenCalledWith(
      '/path/to/ssm/email',
    );
    expect(mockSecretProvider.getSecret).toHaveBeenCalledWith(
      '/path/to/ssm/password',
    );
    expect(mockEnvFileManager.saveEnvironment).toHaveBeenCalledWith(
      mockEnvFilePath,
      {
        NEXT_PUBLIC_CREDENTIAL_EMAIL: 'mockedEmail@example.com',
        NEXT_PUBLIC_CREDENTIAL_PASSWORD: 'mockedPassword',
      },
    );
    const summaryLine = loggedLines(mockLogger.info).find((line) =>
      line.includes('LEVEL CLEARED'),
    );
    expect(summaryLine).toContain('2/2 secrets loaded');
    expect(summaryLine).toContain(mockEnvFilePath);
  });

  it('Should_NotReadOrWriteEnvironment_When_MapValidationRejects', async () => {
    // Arrange
    const command = PullSecretsToEnvCommand.create(
      mockMapPath,
      mockEnvFilePath,
    );
    mockEnvFileManager.getMapping.mockRejectedValueOnce(
      new InvalidArgumentError('Invalid mapping key'),
    );

    // Act
    const action = sut.handle(command);

    // Assert
    await expect(action).rejects.toBeInstanceOf(InvalidArgumentError);
    expect(mockEnvFileManager.getEnvironment).not.toHaveBeenCalled();
    expect(mockSecretProvider.getSecret).not.toHaveBeenCalled();
    expect(mockEnvFileManager.saveEnvironment).not.toHaveBeenCalled();
  });

  it('Should_ThrowSecretsFetchError_When_SecretProviderThrows', async () => {
    // Arrange
    const paramMapContent = {
      NEXT_PUBLIC_CREDENTIAL_EMAIL: '/path/to/ssm/email',
      NON_EXISTENT_PARAM: 'non-existent parameter',
    };
    mockEnvFileManager.getMapping.mockResolvedValue(paramMapContent);
    mockEnvFileManager.getEnvironment.mockResolvedValue({});
    const command = PullSecretsToEnvCommand.create(
      mockMapPath,
      mockEnvFilePath,
    );

    // Act
    const thrown = await sut.handle(command).catch((e: unknown) => e);

    // Assert
    expect(thrown).toBeInstanceOf(SecretsFetchError);
    expect((thrown as SecretsFetchError).failures).toContainEqual({
      envVar: 'NON_EXISTENT_PARAM',
      path: EnvironmentVariable.maskSecretPath('non-existent parameter'),
      reason: 'ParameterNotFound: non-existent parameter',
    });
  });

  it('Should_StripDuplicatedMaskedPathPrefixFromReason_When_SecretOperationErrorMessageIncludesIt', async () => {
    // Arrange
    const secretPath = '/path/to/ssm/db-password';
    const maskedPath = EnvironmentVariable.maskSecretPath(secretPath);
    mockSecretProvider.getSecret = vi.fn(async () => {
      throw new Error(`${maskedPath}: AccessDenied`);
    });
    const paramMapContent = { DB_PASSWORD: secretPath };
    mockEnvFileManager.getMapping.mockResolvedValue(paramMapContent);
    mockEnvFileManager.getEnvironment.mockResolvedValue({});
    const command = PullSecretsToEnvCommand.create(
      mockMapPath,
      mockEnvFilePath,
    );

    // Act
    const thrown = await sut.handle(command).catch((e: unknown) => e);

    // Assert
    expect((thrown as SecretsFetchError).failures).toContainEqual({
      envVar: 'DB_PASSWORD',
      path: maskedPath,
      reason: 'AccessDenied',
    });
  });

  it('Should_NotProduceBlankReason_When_SecretProviderThrowsAggregateErrorWithEmptyMessage', async () => {
    // Arrange
    const secretPath = '/path/to/ssm/db-password';
    mockSecretProvider.getSecret = vi.fn(async () => {
      throw new AggregateError(
        [new Error('connect ECONNREFUSED 127.0.0.1:9999')],
        '',
      );
    });
    const paramMapContent = { DB_PASSWORD: secretPath };
    mockEnvFileManager.getMapping.mockResolvedValue(paramMapContent);
    mockEnvFileManager.getEnvironment.mockResolvedValue({});
    const command = PullSecretsToEnvCommand.create(
      mockMapPath,
      mockEnvFilePath,
    );

    // Act
    const thrown = await sut.handle(command).catch((e: unknown) => e);

    // Assert
    expect((thrown as SecretsFetchError).failures).toContainEqual({
      envVar: 'DB_PASSWORD',
      path: EnvironmentVariable.maskSecretPath(secretPath),
      reason: 'connect ECONNREFUSED 127.0.0.1:9999',
    });
  });

  it('Should_LogWarning_When_SecretHasNoValue', async () => {
    // Arrange
    const paramMapContent = {
      EMPTY_PARAM: '/path/to/ssm/password_no_value',
    };
    mockEnvFileManager.getMapping.mockResolvedValue(paramMapContent);
    mockEnvFileManager.getEnvironment.mockResolvedValue({});
    const command = PullSecretsToEnvCommand.create(
      mockMapPath,
      mockEnvFilePath,
    );

    // Act
    await sut.handle(command);

    // Assert
    const warningLine = loggedLines(mockLogger.warn).find((line) =>
      line.includes('EMPTY_PARAM'),
    );
    expect(warningLine).toContain('no value found');
  });

  it('Should_MaskSecretPath_When_LoggingWarningForEmptySecret', async () => {
    // Arrange
    const paramMapContent = {
      EMPTY_PARAM: '/path/to/ssm/password_no_value',
    };
    mockEnvFileManager.getMapping.mockResolvedValue(paramMapContent);
    mockEnvFileManager.getEnvironment.mockResolvedValue({});
    const command = PullSecretsToEnvCommand.create(
      mockMapPath,
      mockEnvFilePath,
    );

    // Act
    await sut.handle(command);

    // Assert
    const warningLine = loggedLines(mockLogger.warn).find((line) =>
      line.includes('EMPTY_PARAM'),
    );
    expect(warningLine).toContain(
      EnvironmentVariable.maskSecretPath('/path/to/ssm/password_no_value'),
    );
    expect(warningLine).not.toContain('/path/to/ssm/password_no_value');
  });

  it('Should_LogNotFoundWarningInRed_When_SecretDoesNotExist', async () => {
    // Arrange
    const paramMapContent = {
      MISSING_PARAM: '/path/to/ssm/missing',
    };
    mockEnvFileManager.getMapping.mockResolvedValue(paramMapContent);
    mockEnvFileManager.getEnvironment.mockResolvedValue({});
    vi.mocked(mockSecretProvider.getSecret).mockResolvedValueOnce(undefined);
    const command = PullSecretsToEnvCommand.create(
      mockMapPath,
      mockEnvFilePath,
    );

    // Act
    await sut.handle(command);

    // Assert
    const warningLine = mockLogger.warn.mock.calls
      .map((call) => String(call[0]))
      .find((line) => line.includes('MISSING_PARAM'));
    expect(warningLine).toContain(`${String.fromCharCode(27)}[31m`);
    expect(strip(warningLine)).toContain('secret not found');
  });

  it('Should_LogWarningInYellow_When_SecretExistsButIsEmpty', async () => {
    // Arrange
    const paramMapContent = {
      EMPTY_PARAM: '/path/to/ssm/password_no_value',
    };
    mockEnvFileManager.getMapping.mockResolvedValue(paramMapContent);
    mockEnvFileManager.getEnvironment.mockResolvedValue({});
    const command = PullSecretsToEnvCommand.create(
      mockMapPath,
      mockEnvFilePath,
    );

    // Act
    await sut.handle(command);

    // Assert
    const warningLine = mockLogger.warn.mock.calls
      .map((call) => String(call[0]))
      .find((line) => line.includes('EMPTY_PARAM'));
    expect(warningLine).not.toContain(`${String.fromCharCode(27)}[31m`);
  });

  it('Should_LogMaskedValue_When_SecretIsSet', async () => {
    // Arrange
    const paramMapContent = {
      PASSWORD: '/path/to/ssm/password',
    };
    mockEnvFileManager.getMapping.mockResolvedValue(paramMapContent);
    mockEnvFileManager.getEnvironment.mockResolvedValue({});
    const command = PullSecretsToEnvCommand.create(
      mockMapPath,
      mockEnvFilePath,
    );

    // Act
    await sut.handle(command);

    // Assert
    const resolvedLine = loggedLines(mockLogger.info).find((line) =>
      line.includes('PASSWORD'),
    );
    expect(resolvedLine).toContain('***********ord');
  });

  it('Should_RegisterCompleteSecretValuesBeforeSaving_When_ValuesAreResolved', async () => {
    // Arrange
    const paramMapContent = {
      PASSWORD: '/path/to/ssm/password',
    };
    mockEnvFileManager.getMapping.mockResolvedValue(paramMapContent);
    mockEnvFileManager.getEnvironment.mockResolvedValue({});
    const command = PullSecretsToEnvCommand.create(
      mockMapPath,
      mockEnvFilePath,
    );

    // Act
    await sut.handle(command);

    // Assert
    expect(mockSecretMasker.mask).toHaveBeenCalledWith('mockedPassword');
    expect(mockSecretMasker.mask.mock.invocationCallOrder[0]).toBeLessThan(
      mockEnvFileManager.saveEnvironment.mock.invocationCallOrder[0],
    );
    const resolvedLine = loggedLines(mockLogger.info).find((line) =>
      line.includes('PASSWORD'),
    );
    expect(resolvedLine).toContain('***********ord');
    expect(resolvedLine).not.toContain('mockedPassword');
  });

  it('Should_NotRegisterSecretValues_When_ValueIsEmptyOrMissing', async () => {
    // Arrange
    const paramMapContent = {
      EMPTY_PARAM: '/path/to/ssm/password_no_value',
      MISSING_PARAM: '/path/to/ssm/missing',
    };
    mockEnvFileManager.getMapping.mockResolvedValue(paramMapContent);
    mockEnvFileManager.getEnvironment.mockResolvedValue({});
    vi.mocked(mockSecretProvider.getSecret).mockImplementation(
      async (name: string) =>
        name === '/path/to/ssm/password_no_value' ? '' : undefined,
    );
    const command = PullSecretsToEnvCommand.create(
      mockMapPath,
      mockEnvFilePath,
    );

    // Act
    await sut.handle(command);

    // Assert
    expect(mockSecretMasker.mask).not.toHaveBeenCalled();
  });

  it('Should_PropagateExpiredCredentialsError_When_SecretFetchFails', async () => {
    // Arrange
    const paramMapContent = {
      NEXT_PUBLIC_CREDENTIAL_EMAIL: '/path/to/ssm/email',
    };
    mockEnvFileManager.getMapping.mockResolvedValue(paramMapContent);
    mockEnvFileManager.getEnvironment.mockResolvedValue({});
    vi.mocked(mockSecretProvider.getSecret).mockRejectedValue(
      new ExpiredCredentialsError(),
    );
    const command = PullSecretsToEnvCommand.create(
      mockMapPath,
      mockEnvFilePath,
    );

    // Act
    const action = () => sut.handle(command);

    // Assert
    await expect(action).rejects.toThrow(ExpiredCredentialsError);
  });

  it('Should_PropagateSsoSessionExpiredError_When_SecretFetchFails', async () => {
    // Arrange
    const paramMapContent = {
      NEXT_PUBLIC_CREDENTIAL_EMAIL: '/path/to/ssm/email',
    };
    mockEnvFileManager.getMapping.mockResolvedValue(paramMapContent);
    mockEnvFileManager.getEnvironment.mockResolvedValue({});
    vi.mocked(mockSecretProvider.getSecret).mockRejectedValue(
      new SsoSessionExpiredError('developer'),
    );
    const command = PullSecretsToEnvCommand.create(
      mockMapPath,
      mockEnvFilePath,
    );

    // Act
    const action = () => sut.handle(command);

    // Assert
    await expect(action).rejects.toThrow(SsoSessionExpiredError);
  });
});
