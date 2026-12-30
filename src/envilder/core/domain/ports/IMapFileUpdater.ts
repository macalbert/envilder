import type { MapFileConfig } from '../MapFileConfig.js';

/**
 * Where a secret is pushed to. A profile is deliberately absent: it is a
 * local credential choice and never belongs in a committed map file.
 */
export type MapFileTarget = {
  provider: string;
  vaultUrl?: string;
};

export type MapFileUpdateDecision =
  | { kind: 'create'; content: string }
  | { kind: 'append'; content: string }
  | { kind: 'unchanged' }
  | { kind: 'conflict' }
  | { kind: 'invalidJson' }
  | { kind: 'targetMismatch'; fileTarget: MapFileTarget };

export interface IMapFileUpdater {
  resolveTarget(config: MapFileConfig): MapFileTarget;
  /** `existingContent` is `null` when the map file does not exist yet. */
  decideUpdate(
    existingContent: string | null,
    key: string,
    secretPath: string,
    target: MapFileTarget,
    mapFile: string,
  ): MapFileUpdateDecision;
}
