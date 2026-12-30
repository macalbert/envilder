import { DefaultAzureCredential } from '@azure/identity';
import { SecretClient } from '@azure/keyvault-secrets';
import type { ISecretProvider } from '../../domain/ports/ISecretProvider.js';
import { AzureKeyVaultSecretProvider } from './AzureKeyVaultSecretProvider.js';

export function createAzureSecretProvider(vaultUrl: string): ISecretProvider {
  const credential = new DefaultAzureCredential();
  const client = new SecretClient(vaultUrl, credential);
  return new AzureKeyVaultSecretProvider(client);
}
