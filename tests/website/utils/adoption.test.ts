import { describe, expect, it, vi } from 'vitest';
import { fetchPublishedStats } from '../../../src/website/src/utils/adoption';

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
