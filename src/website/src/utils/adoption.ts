/**
 * Public adoption numbers. The Lambda in src/lambdas/adoption-stats collects
 * them daily and publishes them with the website; an unavailable number is
 * left out of the file.
 */
export interface AdoptionStats {
  githubStars?: number;
  npmLastMonth?: number;
  pypiLastMonth?: number;
  nugetLastMonth?: number;
}

/** Written daily to the website bucket; missing until its first run. */
export const ADOPTION_STATS_PATH = '/data/adoption.json';

const TIMEOUT_MS = 5000;

type Fetcher = (url: string, init?: RequestInit) => Promise<Response>;

/**
 * The numbers that the live website shows now. Any failure yields no numbers,
 * so an offline build still succeeds and never shows a made-up one.
 */
export async function fetchPublishedStats(
  fetcher: Fetcher = fetch,
): Promise<AdoptionStats> {
  try {
    const response = await fetcher(
      `https://envilder.com${ADOPTION_STATS_PATH}`,
      { signal: AbortSignal.timeout(TIMEOUT_MS) },
    );
    return response.ok ? ((await response.json()) ?? {}) : {};
  } catch {
    return {};
  }
}

let cached: Promise<AdoptionStats> | undefined;

/** Shared across every page of one build, so the file is read once. */
export function getAdoptionStats(): Promise<AdoptionStats> {
  cached ??= fetchPublishedStats();
  return cached;
}

let current: Promise<AdoptionStats | undefined> | undefined;

/**
 * Browser side: the numbers of today, or undefined when the file cannot be
 * read. Shared by the header and the home page, so a page reads it once.
 */
export function getCurrentStats(): Promise<AdoptionStats | undefined> {
  current ??= fetchCurrentStats();
  return current;
}

export async function fetchCurrentStats(
  fetcher: Fetcher = fetch,
): Promise<AdoptionStats | undefined> {
  try {
    const response = await fetcher(ADOPTION_STATS_PATH);
    return response.ok ? ((await response.json()) ?? undefined) : undefined;
  } catch {
    return undefined;
  }
}

/**
 * What the page shows for one number. Empty for a missing, zero or invalid
 * one, which stays hidden.
 */
export function displayCount(value: unknown, lang: string): string {
  if (typeof value !== 'number' || !(value > 0)) {
    return '';
  }
  return new Intl.NumberFormat(lang, {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value);
}

/**
 * Downloads of last month in every registry, rounded down to thousands.
 * Empty when the total is unknown or under a thousand, which stays hidden.
 */
export function displayDownloads(stats: AdoptionStats, lang: string): string {
  const total = [stats.npmLastMonth, stats.pypiLastMonth, stats.nugetLastMonth]
    .filter((count) => typeof count === 'number' && count > 0)
    .reduce<number>((sum, count) => sum + Number(count), 0);
  const thousands = Math.floor(total / 1000) * 1000;
  return thousands > 0 ? new Intl.NumberFormat(lang).format(thousands) : '';
}
