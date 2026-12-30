import 'reflect-metadata';
import { Container } from 'inversify';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { configureInfrastructureServices } from '../../../../src/envilder/apps/shared/ContainerConfiguration.js';
import {
  DependencyMissingError,
  InvalidArgumentError,
} from '../../../../src/envilder/core/domain/errors/DomainErrors.js';
import type { MapFileConfig } from '../../../../src/envilder/core/domain/MapFileConfig.js';
import type { ILogger } from '../../../../src/envilder/core/domain/ports/ILogger.js';
import { TYPES } from '../../../../src/envilder/core/types.js';

describe('configureInfrastructureServices', () => {
  let container: Container;
  let mockLogger: ILogger;

  beforeEach(() => {
    container = new Container();
    mockLogger = {
      info: vi.fn(),
      warn: vi.fn(),
      error: vi.fn(),
    };
    container.bind<ILogger>(TYPES.ILogger).toConstantValue(mockLogger);
  });

  it('Should_LogWarning_When_ProfileIsSetWithAzureProvider', () => {
    // Arrange
    const config = {
      provider: 'azure',
      vaultUrl: 'https://my-vault.vault.azure.net',
      profile: 'myprofile',
    };

    // Act
    configureInfrastructureServices(container, config);

    // Assert
    expect(mockLogger.warn).toHaveBeenCalledWith(
      expect.stringContaining(
        '--profile is only supported with the aws provider',
      ),
    );
  });

  it('Should_NotLogWarning_When_ProfileIsSetWithAwsProvider', () => {
    // Arrange
    const config = {
      provider: 'aws',
      profile: 'myprofile',
    };

    // Act
    configureInfrastructureServices(container, config);

    // Assert
    expect(mockLogger.warn).not.toHaveBeenCalled();
  });

  it('Should_NotLogWarning_When_ProfileIsNotSet', () => {
    // Arrange
    const config = {
      provider: 'azure',
      vaultUrl: 'https://my-vault.vault.azure.net',
    };

    // Act
    configureInfrastructureServices(container, config);

    // Assert
    expect(mockLogger.warn).not.toHaveBeenCalled();
  });

  it('Should_ThrowInvalidArgumentError_When_UnsupportedProviderSelected', () => {
    // Arrange
    const unsupportedConfig = { provider: 'HashiCorp' };

    // Act
    const act = () =>
      configureInfrastructureServices(container, unsupportedConfig);

    // Assert
    expect(act).toThrow(
      new InvalidArgumentError(
        'Unsupported provider: HashiCorp. Supported providers: aws, azure',
      ),
    );
  });

  it('Should_ThrowDependencyMissingError_When_AzureHasNoVaultUrl', () => {
    // Arrange
    const config = { provider: 'azure' };

    // Act
    const act = () => configureInfrastructureServices(container, config);

    // Assert
    expect(act).toThrow(
      new DependencyMissingError(
        'vaultUrl is required when using Azure provider. Set it in $config.vaultUrl in your map file or via --vault-url flag.',
      ),
    );
  });

  it('Should_WarnAboutProfile_When_ProviderIsAlsoUnsupported', () => {
    // Arrange
    const config = { provider: 'gcp', profile: 'myprofile' };

    // Act
    const act = () => configureInfrastructureServices(container, config);

    // Assert
    expect(act).toThrow(InvalidArgumentError);
    expect(mockLogger.warn).toHaveBeenCalledWith(
      '--profile is only supported with the aws provider and will be ignored (current provider: gcp).',
    );
  });

  it.each([{}, { provider: '' }, { provider: 'AWS' }])(
    'Should_BindSecretProvider_When_ConfigIs_%j',
    (config) => {
      // Act
      configureInfrastructureServices(container, config);

      // Assert
      expect(container.isBound(TYPES.ISecretProvider)).toBe(true);
    },
  );

  it.each([5, {}, { toString: null }])(
    'Should_IgnoreVaultUrlType_When_ProviderIsAwsAndVaultUrlIs_%j',
    (vaultUrl) => {
      // Arrange
      const config = { vaultUrl } as unknown as MapFileConfig;

      // Act
      configureInfrastructureServices(container, config);

      // Assert
      expect(container.isBound(TYPES.ISecretProvider)).toBe(true);
    },
  );

  it('Should_IgnoreVaultUrl_When_ProviderIsAwsAndVaultUrlIsDeeplyNested', () => {
    // Arrange
    const depth = 12_000;
    const vaultUrl = JSON.parse(
      `${'{"x":'.repeat(depth)}0${'}'.repeat(depth)}`,
    );

    // Act
    configureInfrastructureServices(container, { vaultUrl });

    // Assert
    expect(container.isBound(TYPES.ISecretProvider)).toBe(true);
  });
});
