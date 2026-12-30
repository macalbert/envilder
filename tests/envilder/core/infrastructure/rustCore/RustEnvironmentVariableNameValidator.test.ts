import { describe, expect, it } from 'vitest';
import { RustEnvironmentVariableNameValidator } from '../../../../../src/envilder/core/infrastructure/rustCore/RustEnvironmentVariableNameValidator';

const invalidMessage = (quotedName: string) =>
  `Invalid environment variable name ${quotedName}: names may only contain ` +
  'letters, digits, underscore, dot, hyphen and slash, so that they can be ' +
  'read back from a .env file';

describe('RustEnvironmentVariableNameValidator', () => {
  it.each(['DB_URL', 'a.b-c', 'Database/Password'])(
    'Should_FindNoViolation_When_NameIs_%j',
    (name) => {
      // Arrange
      const sut = new RustEnvironmentVariableNameValidator();

      // Act
      const actual = sut.findViolation(name);

      // Assert
      expect(actual).toBeUndefined();
    },
  );

  it.each([
    ['', 'Environment variable name cannot be empty'],
    [' \t\uFEFF', 'Environment variable name cannot be empty'],
    ['A=B', invalidMessage('"A=B"')],
    ['A\nB', invalidMessage('"A\\nB"')],
    ['A\u2028B', invalidMessage('"A\\u2028B"')],
    ['contraseny\u00E0', invalidMessage('"contraseny\u00E0"')],
    ['A\uD800', invalidMessage('"A\uFFFD"')],
    [
      '__proto__',
      'Unsupported environment variable name "__proto__": a .env parser cannot read this name back, so it would be written but never resolved',
    ],
  ])('Should_ExplainViolation_When_NameIs_%j', (name, expected) => {
    // Arrange
    const sut = new RustEnvironmentVariableNameValidator();

    // Act
    const actual = sut.findViolation(name);

    // Assert
    expect(actual).toBe(expected);
  });
});
