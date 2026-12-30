import { describe, expect, it, vi } from 'vitest';
import { createAzureSecretProvider } from '../../../../../src/envilder/core/infrastructure/azure/AzureSecretProviderFactory.js';

vi.mock('@azure/identity', () => ({
  DefaultAzureCredential: class {},
}));

vi.mock('@azure/keyvault-secrets', () => ({
  SecretClient: class {},
}));

describe('createAzureSecretProvider', () => {
  it('Should_ReturnAzureProvider_When_VaultUrlProvided', () => {
    // Arrange
    const vaultUrl = 'https://my-vault.vault.azure.net';

    // Act
    const result = createAzureSecretProvider(vaultUrl);

    // Assert
    expect(result).toBeDefined();
  });
});
