import type { MapFileConfig } from '../MapFileConfig.js';

/**
 * One reason a map file cannot be used. `key` names the offending entry
 * (`DB_URL`, `$config.profile`, `--provider`, or `(root)` for the document
 * itself), and `message` describes it on its own. Neither ever carries a
 * mapped value.
 */
export type MapFileViolation = {
  readonly key: string;
  readonly message: string;
};

/**
 * What the map file is checked against besides the schema: the provider
 * options given outside the file, which take precedence over `$config` as they
 * do on a run, and the providers the caller can actually use.
 */
export type MapFileValidationContext = {
  readonly overrides: MapFileConfig;
  readonly supportedProviders: readonly string[];
};

/** The rules live in the shared core (`src/envilder-core`), not here. */
export interface IMapFileValidator {
  /**
   * Parses the content of a map file and returns every violation found, an
   * empty list when the file is usable. `mapPath` only names the file in the
   * messages.
   */
  validate(
    content: string,
    mapPath: string,
    context: MapFileValidationContext,
  ): MapFileViolation[];
}
