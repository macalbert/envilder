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

  it('Should_ThrowInvalidArgument_When_ProviderIsNotText', () => {
    // Arrange
    const config = { provider: 5 as unknown as string };

    // Act
    const action = () => sut.resolveTarget(config);

    // Assert
    expect(action).toThrow(
      new InvalidArgumentError(
        '$config.provider must be a string, not a number.',
      ),
    );
  });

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
