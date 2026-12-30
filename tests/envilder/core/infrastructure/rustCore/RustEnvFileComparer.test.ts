import { describe, expect, it } from 'vitest';
import { RustEnvFileComparer } from '../../../../../src/envilder/core/infrastructure/rustCore/RustEnvFileComparer';

const HALF_A_PAIR = String.fromCharCode(0xd800);
const REPLACEMENT_CHARACTER = String.fromCharCode(0xfffd);

describe('RustEnvFileComparer', () => {
  const sut = new RustEnvFileComparer();

  it('Should_ReturnTheKeyComparison_When_EnvFileKeysAreCompared', () => {
    // Arrange
    const entries = [
      { key: 'DB_URL', value: 'fake-value' },
      { key: 'DEBUG', value: 'true' },
      { key: 'DEBUG', value: 'false' },
    ];

    // Act
    const actual = sut.compareKeys(['DB_URL', 'API_KEY'], entries);

    // Assert
    expect(actual).toEqual({
      present: ['DB_URL'],
      missing: ['API_KEY'],
      undeclared: ['DEBUG'],
      duplicates: [{ key: 'DEBUG', count: 2 }],
    });
  });

  it('Should_ReturnOneCheckPerReading_When_ValuesAreCompared', () => {
    // Arrange
    const entries = [{ key: 'A', value: 'fake-value' }];

    // Act
    const actual = sut.compareValues(entries, [
      {
        variable: 'A',
        path: '/a',
        remote: { status: 'read', value: 'fake-value' },
      },
      { variable: 'B', path: '/b', remote: { status: 'absent' } },
    ]);

    // Assert
    expect(actual).toEqual([
      { variable: 'A', path: '/a', status: 'matches' },
      { variable: 'B', path: '/b', status: 'unreadable', reason: 'not found' },
    ]);
  });

  it('Should_ReportDiffers_When_RemoteValueHoldsHalfASurrogatePair', () => {
    // Arrange
    const entries = [{ key: 'A', value: REPLACEMENT_CHARACTER }];

    // Act
    const actual = sut.compareValues(entries, [
      {
        variable: 'A',
        path: '/a',
        remote: { status: 'read', value: HALF_A_PAIR },
      },
    ]);

    // Assert
    expect(actual[0].status).toBe('differs');
  });

  it('Should_CountMissingKeys_When_KeyFailuresAreSummarized', () => {
    // Arrange
    const comparison = {
      present: [],
      missing: ['A', 'B'],
      undeclared: ['C'],
      duplicates: [{ key: 'D', count: 2 }],
    };

    // Act
    const actual = sut.summarizeKeyFailures(comparison, '.env');

    // Assert
    expect(actual).toBe('2 missing from .env, 1 duplicated in .env');
  });

  it('Should_CountFailingValues_When_ValueFailuresAreSummarized', () => {
    // Arrange
    const checks = [
      { variable: 'A', path: '/a', status: 'differs' as const },
      { variable: 'B', path: '/b', status: 'unreadable' as const },
    ];

    // Act
    const actual = sut.summarizeValueFailures(checks);

    // Assert
    expect(actual).toBe('1 differs, 1 unreadable');
  });
});
