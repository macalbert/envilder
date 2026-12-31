import { describe, expect, it, vi } from 'vitest';
import {
  displayCount,
  displayDownloads,
  fetchCurrentStats,
  fetchPublishedStats,
} from '../../../src/website/src/utils/adoption';

const jsonResponse = (body: unknown, ok = true) =>
  ({ ok, json: async () => body }) as Response;

describe('fetchPublishedStats', () => {
  it('Should_ReturnPublishedNumbers_When_WebsiteResponds', async () => {
    // Arrange
    const stats = { githubStars: 139, nugetLastMonth: 4802 };
    const fetcher = vi.fn(async (_url: string, _init?: RequestInit) =>
      jsonResponse(stats),
    );

    // Act
    const actual = await fetchPublishedStats(fetcher);

    // Assert
    expect(actual).toEqual(stats);
    expect(fetcher.mock.calls[0][0]).toBe(
      'https://envilder.com/data/adoption.json',
    );
  });

  it.each([
    ['FileIsMissing', async () => jsonResponse('Not found', false)],
    ['FileIsNull', async () => jsonResponse(null)],
    [
      'RequestFails',
      async () => {
        throw new Error('offline');
      },
    ],
  ])('Should_ReturnNoNumbers_When_%s', async (_case, fetcher) => {
    // Act
    const actual = await fetchPublishedStats(fetcher);

    // Assert
    expect(actual).toEqual({});
  });
});

describe('fetchCurrentStats', () => {
  it('Should_ReadFileOfThisSite_When_FileExists', async () => {
    // Arrange
    const stats = { githubStars: 140 };
    const fetcher = vi.fn(async (_url: string, _init?: RequestInit) =>
      jsonResponse(stats),
    );

    // Act
    const actual = await fetchCurrentStats(fetcher);

    // Assert
    expect(actual).toEqual(stats);
    expect(fetcher.mock.calls[0][0]).toBe('/data/adoption.json');
  });

  it.each([
    ['FileIsMissing', async () => jsonResponse('Not found', false)],
    ['FileIsNull', async () => jsonResponse(null)],
    [
      'RequestFails',
      async () => {
        throw new Error('offline');
      },
    ],
  ])('Should_ReturnUndefined_When_%s', async (_case, fetcher) => {
    // Act
    const actual = await fetchCurrentStats(fetcher);

    // Assert
    expect(actual).toBeUndefined();
  });
});

describe('displayCount', () => {
  it('Should_ShowCompactNumber_When_CountIsKnown', () => {
    // Act
    const actual = displayCount(4802, 'en');

    // Assert
    expect(actual).toBe('4.8K');
  });

  it.each([
    ['Missing', undefined],
    ['Null', null],
    ['Zero', 0],
    ['Negative', -1],
    ['Text', '139'],
  ])('Should_ShowNothing_When_CountIs%s', (_case, value) => {
    // Act
    const actual = displayCount(value, 'en');

    // Assert
    expect(actual).toBe('');
  });
});

describe('displayDownloads', () => {
  it.each([
    ['en', '13,000'],
    ['ca', '13.000'],
    ['es', '13.000'],
  ])('Should_RoundDownToThousands_When_LanguageIs_%s', (lang, expected) => {
    // Arrange
    const stats = {
      npmLastMonth: 6521,
      pypiLastMonth: 1544,
      nugetLastMonth: 5399,
    };

    // Act
    const actual = displayDownloads(stats, lang);

    // Assert
    expect(actual).toBe(expected);
  });

  it('Should_CountKnownRegistries_When_OneNumberIsMissing', () => {
    // Arrange
    const stats = { npmLastMonth: 6521, nugetLastMonth: 5399 };

    // Act
    const actual = displayDownloads(stats, 'en');

    // Assert
    expect(actual).toBe('11,000');
  });

  it.each([
    ['NothingIsKnown', {}],
    ['TotalIsUnderAThousand', { npmLastMonth: 999 }],
    ['NumberIsInvalid', { npmLastMonth: '6521' as unknown as number }],
  ])('Should_ShowNothing_When_%s', (_case, stats) => {
    // Act
    const actual = displayDownloads(stats, 'en');

    // Assert
    expect(actual).toBe('');
  });
});
