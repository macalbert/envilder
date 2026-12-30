import type {
  EnvFileKeyComparison,
  EnvValueCheck,
  EnvValueStatus,
} from '../../../core/domain/EnvFileComparison.js';
import type { MapFileViolation } from '../../../core/domain/ports/IMapFileValidator.js';
import type {
  RemoteKeyCheck,
  SecretExistenceStatus,
} from '../../../core/domain/SecretExistence.js';
import { describeError } from '../../../core/infrastructure/describeError.js';
import { callRustCoreWithExactText } from '../../../core/infrastructure/rustCore/RustCore.js';

/**
 * What `envilder validate` found, step by step. A step that did not run, for
 * example the remote check with `--offline` or after an invalid map file, is
 * left out.
 */
export type ValidationResults = {
  offline: boolean;
  mapFile?: {
    readonly path: string;
    readonly violations: readonly MapFileViolation[];
  };
  keys?: {
    readonly provider: string;
    readonly checks: readonly RemoteKeyCheck[];
  };
  envFile?: {
    readonly path: string;
    readonly comparison: EnvFileKeyComparison;
  };
  values?: readonly EnvValueCheck[];
};

export type ValidationJsonKey = {
  name: string;
  provider: string;
  path: string;
  status: SecretExistenceStatus;
  reason?: string;
};

export type ValidationJsonEnvFileKey = {
  name: string;
  status: 'present' | 'missing';
  value?: EnvValueStatus;
  reason?: string;
};

/**
 * The document `envilder validate --format json` prints. A section is left
 * out when its step did not run, and `error` when nothing stopped the run. It never carries a secret value: value
 * comparison only reports `matches`, `differs` or `unreadable`.
 */
export type ValidationJson = {
  valid: boolean;
  offline: boolean;
  mapFile?: {
    path: string;
    valid: boolean;
    errors: { key: string; message: string }[];
  };
  keys?: ValidationJsonKey[];
  envFile?: {
    path: string;
    valid: boolean;
    keys: ValidationJsonEnvFileKey[];
    duplicates: { name: string; count: number }[];
    undeclared: string[];
  };
  error?: { message: string };
};

/**
 * Shapes the validation results as JSON. `error` is what stopped the run
 * before every step finished, such as expired credentials; a failed check is
 * not an error.
 */
export function toValidationJson(
  results: ValidationResults,
  error?: unknown,
): ValidationJson {
  return callRustCoreWithExactText<{ report: ValidationJson }>(
    'build_validation_report',
    { ...results, ...(error !== undefined && { error: describeError(error) }) },
  ).report;
}
