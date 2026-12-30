import type {
  EnvFileEntry,
  EnvFileKeyComparison,
  EnvValueCheck,
  RemoteReading,
} from '../../domain/EnvFileComparison.js';
import type { IEnvFileComparer } from '../../domain/ports/IEnvFileComparer.js';
import { callRustCore, callRustCoreWithExactText } from './RustCore.js';

export class RustEnvFileComparer implements IEnvFileComparer {
  compareKeys(
    declared: readonly string[],
    entries: readonly EnvFileEntry[],
  ): EnvFileKeyComparison {
    // Only the keys cross: comparing them needs no value.
    return callRustCore('compare_env_file_keys', {
      declared,
      assigned: entries.map(({ key }) => key),
    });
  }

  compareValues(
    entries: readonly EnvFileEntry[],
    readings: readonly RemoteReading[],
  ): EnvValueCheck[] {
    return callRustCoreWithExactText<{ checks: EnvValueCheck[] }>(
      'check_env_file_values',
      { entries, readings },
    ).checks;
  }

  summarizeKeyFailures(
    { missing, duplicates }: EnvFileKeyComparison,
    envFileName: string,
  ): string {
    return callRustCore<{ summary: string }>('summarize_env_file_failures', {
      missing: missing.length,
      duplicated: duplicates.length,
      envFileName,
    }).summary;
  }

  summarizeValueFailures(checks: readonly EnvValueCheck[]): string {
    return callRustCore<{ summary: string }>('summarize_value_failures', {
      statuses: checks.map(({ status }) => status),
    }).summary;
  }
}
