import type { MapFileConfig } from '../MapFileConfig.js';

export type MapFileViolation = {
  readonly key: string;
  readonly message: string;
};

export type MapFileValidationContext = {
  readonly overrides: MapFileConfig;
  readonly supportedProviders: readonly string[];
};

export interface IMapFileValidator {
  validate(
    content: string,
    mapPath: string,
    context: MapFileValidationContext,
  ): MapFileViolation[];
}
