import type {
  EnvFileEntry,
  EnvFileKeyComparison,
  EnvValueCheck,
  RemoteReading,
} from '../EnvFileComparison.js';

export interface IEnvFileComparer {
  compareKeys(
    declared: readonly string[],
    entries: readonly EnvFileEntry[],
  ): EnvFileKeyComparison;

  compareValues(
    entries: readonly EnvFileEntry[],
    readings: readonly RemoteReading[],
  ): EnvValueCheck[];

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
