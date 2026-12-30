import type { MapFileConfig } from '../../domain/MapFileConfig.js';
import { callRustCore } from './RustCore.js';

export type ProviderProblem = {
  readonly kind: 'unsupportedProvider' | 'missingField';
  readonly message: string;
};

export type ProviderSelection = {
  readonly provider: string;
  readonly problem?: ProviderProblem;
};

export function selectProvider(
  { provider, vaultUrl }: MapFileConfig,
  supportedProviders: readonly string[],
): ProviderSelection {
  return callRustCore<ProviderSelection>('select_provider', {
    provider,
    // A map file can hold any JSON type here, and aws ignores the field.
    vaultUrl: toText(vaultUrl),
    supportedProviders,
  });
}

function toText(value: unknown): string | undefined {
  if (!value) {
    return undefined;
  }
  return typeof value === 'string' ? value : JSON.stringify(value);
}
