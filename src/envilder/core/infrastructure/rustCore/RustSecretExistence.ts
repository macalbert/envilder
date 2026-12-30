import type {
  RemoteKeyCheck,
  SecretExistenceStatus,
} from '../../domain/SecretExistence.js';
import { callRustCore } from './RustCore.js';

type Description = {
  readonly descriptions: readonly string[];
  readonly summary: string;
};

/** How a status reads in text output: `access denied`, not `access_denied`. */
export function describeSecretExistenceStatus(
  status: SecretExistenceStatus,
): string {
  return describeStatuses([status]).descriptions[0];
}

/**
 * Counts the failing checks by status, for example `2 missing, 1 access
 * denied`. Empty when every secret exists.
 */
export function summarizeFailures(checks: readonly RemoteKeyCheck[]): string {
  return describeStatuses(checks.map(({ status }) => status)).summary;
}

function describeStatuses(
  statuses: readonly SecretExistenceStatus[],
): Description {
  return callRustCore('describe_secret_existence', { statuses });
}
