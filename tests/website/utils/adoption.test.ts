import { describe, expect, it, vi } from 'vitest';
import { fetchNugetLastMonth } from '../../../src/website/src/utils/adoption';

const jsonResponse = (body: unknown, ok = true) =>
  ({ ok, json: async () => body }) as Response;

const week = (date: string, count: unknown) => ({
  week: `${date}T00:00:00Z`,
  count,
});

describe('fetchNugetLastMonth', () => {
  it('Should_ReturnDownloadsOfLastFourWeeks_When_HistoryIsCumulative', async () => {
    // Arrange
    const fetcher = vi.fn(async (_url: string, _init?: RequestInit) =>
      jsonResponse({
        downloads: [
          week('2026-11-16', 7475),
          week('2026-11-23', 9453),
          week('2026-11-30', 10678),
          week('2026-12-07', 10813),
          week('2026-12-14', 12660),
          week('2026-12-21', 14255),
        ],
      }),
    );

    // Act
    const actual = await fetchNugetLastMonth(fetcher);

    // Assert
    expect(actual).toBe(4802);
  });

  it.each([
    ['HistoryIsEmpty', { downloads: [] }],
    ['PayloadIsUnexpected', { error: 'nope' }],
    ['HistoryIsNotAList', { downloads: {} }],
    ['HistoryHasNullEntries', { downloads: [null, week('2026-12-21', 14255)] }],
    ['LatestEntryIsNull', { downloads: [week('2026-11-23', 9453), null] }],
    [
      'BaselineWeekIsMissing',
      { downloads: [week('2026-11-16', 7475), week('2026-12-21', 14255)] },
    ],
    [
      'CountIsNotNumeric',
      { downloads: [week('2026-11-23', null), week('2026-12-21', 14255)] },
    ],
  ])('Should_ReturnNull_When_%s', async (_case, body) => {
    // Arrange
    const fetcher = async () => jsonResponse(body);

    // Act
    const actual = await fetchNugetLastMonth(fetcher);

    // Assert
    expect(actual).toBeNull();
  });

  it('Should_ReturnNull_When_ApiRespondsWithError', async () => {
    // Arrange
    const fetcher = async () => jsonResponse({}, false);

    // Act
    const actual = await fetchNugetLastMonth(fetcher);

    // Assert
    expect(actual).toBeNull();
  });

  it('Should_ReturnNull_When_RequestFails', async () => {
    // Arrange
    const fetcher = async () => {
      throw new Error('offline');
    };

    // Act
    const actual = await fetchNugetLastMonth(fetcher);

    // Assert
    expect(actual).toBeNull();
  });
});
