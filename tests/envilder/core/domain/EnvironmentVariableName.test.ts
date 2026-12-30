import { describe, expect, it } from 'vitest';
import { EnvironmentVariableName } from '../../../../src/envilder/core/domain/EnvironmentVariableName';
import { InvalidArgumentError } from '../../../../src/envilder/core/domain/errors/DomainErrors';

describe('EnvironmentVariableName', () => {
  it('Should_KeepName_When_ValidatorFindsNoViolation', () => {
    // Arrange
    const validator = { findViolation: () => undefined };

    // Act
    const actual = EnvironmentVariableName.parse('DB_URL', validator);

    // Assert
    expect(actual.toString()).toBe('DB_URL');
  });

  it('Should_ThrowInvalidArgumentError_When_ValidatorFindsViolation', () => {
    // Arrange
    const validator = { findViolation: () => 'not a usable name' };

    // Act
    const act = () => EnvironmentVariableName.parse('DB URL', validator);

    // Assert
    expect(act).toThrow(new InvalidArgumentError('not a usable name'));
  });
});
