import type {
  EnvFileEntry,
  EnvFileKeyComparison,
  EnvValueCheck,
  RemoteReading,
} from '../EnvFileComparison.js';

/** Compares an env file with the variables a map file declares. */
export interface IEnvFileComparer {
  compareKeys(
    declared: readonly string[],
    entries: readonly EnvFileEntry[],
  ): EnvFileKeyComparison;

  /**
   * One check per reading, comparing it with the last assignment of its
   * variable. No check carries either value.
   */
  compareValues(
    entries: readonly EnvFileEntry[],
    readings: readonly RemoteReading[],
  ): EnvValueCheck[];

  /**
   * Counts what makes the env file fail, for example `1 missing from .env`.
   * Empty when only warnings remain.
   */
  summarizeKeyFailures(
    comparison: EnvFileKeyComparison,
    envFileName: string,
  ): string;

  /**
   * Counts the values that fail, for example `2 differ, 1 unreadable`. Empty
   * when every compared value matches.
   */
  summarizeValueFailures(checks: readonly EnvValueCheck[]): string;
}
