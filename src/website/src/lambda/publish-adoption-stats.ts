import type { AdoptionStats } from '../utils/adoption';

/**
 * Saves the current adoption numbers as JSON. A source that failed is left
 * out, so the page keeps its build-time number. When every source fails it
 * throws: the previous file stays and the scheduled run is retried.
 */
export async function publishAdoptionStats(
  load: () => Promise<AdoptionStats>,
  save: (json: string) => Promise<void>,
): Promise<void> {
  const stats = await load();
  const entries = Object.entries(stats);
  const available = entries.filter(([, value]) => value !== null);
  const missing = entries
    .filter(([, value]) => value === null)
    .map(([key]) => key);

  if (available.length === 0) {
    throw new Error('No adoption source responded');
  }
  if (missing.length > 0) {
    console.warn(
      JSON.stringify({ message: 'Adoption sources unavailable', missing }),
    );
  }

  await save(JSON.stringify(Object.fromEntries(available)));
}
