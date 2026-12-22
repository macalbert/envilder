import { fetchStarCount, getStarCount } from './github-stars';

/**
 * Public adoption numbers, fetched from the registries' public APIs once
 * per build, and daily by the Lambda that refreshes ADOPTION_STATS_PATH. Any source that fails or times out is left out, so an
 * offline build still succeeds and never shows a made-up number.
 */
export interface AdoptionStats {
  githubStars: number | null;
  npmLastMonth: number | null;
  pypiLastMonth: number | null;
  nugetLastMonth: number | null;
}

/** Written daily to the website bucket; missing until its first run. */
export const ADOPTION_STATS_PATH = '/data/adoption.json';

const TIMEOUT_MS = 5000;
const FOUR_WEEKS_MS = 28 * 24 * 60 * 60 * 1000;

type Fetcher = (url: string, init?: RequestInit) => Promise<Response>;

async function getJson(
  url: string,
  fetcher: Fetcher = fetch,
): Promise<unknown> {
  try {
    const response = await fetcher(url, {
      headers: { 'User-Agent': 'envilder-website-build' },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    return response.ok ? await response.json() : null;
  } catch {
    return null;
  }
}

function pickNumber(value: unknown): number | null {
  return typeof value === 'number' && Number.isFinite(value) ? value : null;
}

interface NugetSnapshot {
  week: string;
  count: unknown;
}

function isSnapshot(entry: unknown): entry is NugetSnapshot {
  return typeof (entry as NugetSnapshot | null)?.week === 'string';
}

/**
 * NuGet only publishes all-time totals. NuGet Trends keeps a weekly snapshot
 * of that total, so the last month is the latest one minus the one taken
 * four weeks earlier.
 */
export async function fetchNugetLastMonth(
  fetcher: Fetcher = fetch,
): Promise<number | null> {
  const history = (await getJson(
    'https://nugettrends.com/api/package/history/Envilder?months=2',
    fetcher,
  )) as { downloads?: unknown } | null;
  const snapshots = Array.isArray(history?.downloads)
    ? history.downloads.filter(isSnapshot)
    : [];
  const latest = snapshots.at(-1);
  if (!latest) {
    return null;
  }

  const baselineTime = Date.parse(latest.week) - FOUR_WEEKS_MS;
  const baseline = snapshots.find(
    ({ week }) => Date.parse(week) === baselineTime,
  );
  const latestTotal = pickNumber(latest.count);
  const baselineTotal = pickNumber(baseline?.count);

  return latestTotal === null || baselineTotal === null
    ? null
    : latestTotal - baselineTotal;
}

export async function loadAdoptionStats(
  loadStars: () => Promise<number | null> = fetchStarCount,
): Promise<AdoptionStats> {
  const [githubStars, npm, pypi, nugetLastMonth] = (await Promise.all([
    loadStars(),
    getJson('https://api.npmjs.org/downloads/point/last-month/envilder'),
    getJson('https://pypistats.org/api/packages/envilder/recent'),
    fetchNugetLastMonth(),
  ])) as [
    number | null,
    { downloads?: unknown } | null,
    { data?: { last_month?: unknown } } | null,
    number | null,
  ];

  return {
    githubStars,
    npmLastMonth: pickNumber(npm?.downloads),
    pypiLastMonth: pickNumber(pypi?.data?.last_month),
    nugetLastMonth,
  };
}

let cached: Promise<AdoptionStats> | undefined;

/** Shared across every page of one build, so each API is hit once. */
export function getAdoptionStats(): Promise<AdoptionStats> {
  cached ??= loadAdoptionStats(getStarCount);
  return cached;
}

export function formatCount(value: number, lang: string): string {
  return new Intl.NumberFormat(lang, {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value);
}
