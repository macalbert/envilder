import { describe, expect, it } from 'vitest';
import { RustMapFileParser } from '../../../../../src/envilder/core/infrastructure/rustCore/RustMapFileParser';

describe('RustMapFileParser', () => {
  const sut = new RustMapFileParser();

  it('Should_KeepEveryCodeUnit_When_AValueHoldsHalfASurrogatePair', () => {
    // Arrange
    const content = '{"$config":{"provider":"aws"},"A":"\\ud800"}';

    // Act
    const actual = sut.parse(content);

    // Assert
    expect(actual).toEqual({
      kind: 'parsed',
      config: { provider: 'aws' },
      mappings: { A: '\ud800' },
    });
  });

  it('Should_ReturnInvalidJson_When_ContentStartsWithAByteOrderMark', () => {
    // Arrange
    const content = '\ufeff{}';

    // Act
    const actual = sut.readConfig(content);

    // Assert
    expect(actual).toEqual({ kind: 'invalidJson' });
  });
});
