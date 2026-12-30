import { describe, expect, it } from 'vitest';
import { InvalidArgumentError } from '../../../../../src/envilder/core/domain/errors/DomainErrors';
import { RustMapFileUpdater } from '../../../../../src/envilder/core/infrastructure/rustCore/RustMapFileUpdater';

const VAULT_URL = 'https://my-vault.vault.azure.net';

describe('RustMapFileUpdater', () => {
  const sut = new RustMapFileUpdater();

  it('Should_ReturnTarget_When_ConfigNamesAProvider', () => {
    // Arrange
    const config = { provider: 'AZURE', vaultUrl: VAULT_URL, profile: 'dev' };

    // Act
    const actual = sut.resolveTarget(config);

    // Assert
    expect(actual).toEqual({ provider: 'azure', vaultUrl: VAULT_URL });
  });

  it('Should_IgnoreTheVault_When_AwsConfigHoldsOneTheCoreCannotRead', () => {
    // Arrange
    const vaultUrl = { '\ud800': 1 } as unknown as string;

    // Act
    const actual = sut.resolveTarget({ provider: 'aws', vaultUrl });

    // Assert
    expect(actual).toEqual({ provider: 'aws' });
  });

  it.each([
    [{ '\ud800': 1 }, 'an object'],
    [[{ '\ud800': 1 }], 'an array'],
    [Number.POSITIVE_INFINITY, 'a number'],
  ])('Should_NameTheType_When_AzureVaultIsNotText_%#', (value, type) => {
    // Arrange
    const vaultUrl = value as unknown as string;

    // Act
    const action = () => sut.resolveTarget({ provider: 'azure', vaultUrl });

    // Assert
    expect(action).toThrow(
      new InvalidArgumentError(
        `$config.vaultUrl must be a string, not ${type}.`,
      ),
    );
  });

  it.each([5, Number.POSITIVE_INFINITY])(
    'Should_ThrowInvalidArgument_When_ProviderIsTheNumber_%s',
    (provider) => {
      // Arrange
      const config = { provider: provider as unknown as string };

      // Act
      const action = () => sut.resolveTarget(config);

      // Assert
      expect(action).toThrow(
        new InvalidArgumentError(
          '$config.provider must be a string, not a number.',
        ),
      );
    },
  );

  it('Should_ReturnFileTarget_When_FileTargetsAnotherStore', () => {
    // Arrange
    const content = `{"$config":{"provider":"azure","vaultUrl":"${VAULT_URL}"}}`;

    // Act
    const actual = sut.decideUpdate(
      content,
      'API_KEY',
      '/k',
      { provider: 'aws' },
      'envilder.json',
    );

    // Assert
    expect(actual).toEqual({
      kind: 'targetMismatch',
      fileTarget: { provider: 'azure', vaultUrl: VAULT_URL },
    });
  });

  it('Should_ThrowInvalidArgument_When_FileProviderIsNotText', () => {
    // Arrange
    const content = '{"$config":{"provider":true}}';

    // Act
    const action = () =>
      sut.decideUpdate(
        content,
        'API_KEY',
        '/k',
        { provider: 'aws' },
        'envilder.json',
      );

    // Assert
    expect(action).toThrow(InvalidArgumentError);
  });
});
