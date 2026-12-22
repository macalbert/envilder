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

export function formatCount(value: number, lang: string): string {
  return new Intl.NumberFormat(lang, {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value);
}
