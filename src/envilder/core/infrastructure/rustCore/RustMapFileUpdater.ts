import { InvalidArgumentError } from '../../domain/errors/DomainErrors.js';
import type { MapFileConfig } from '../../domain/MapFileConfig.js';
import type {
  IMapFileUpdater,
  MapFileTarget,
  MapFileUpdateDecision,
} from '../../domain/ports/IMapFileUpdater.js';
import { callRustCore } from './RustCore.js';

type InvalidConfig = { kind: 'invalidConfig'; message: string };

export class RustMapFileUpdater implements IMapFileUpdater {
  resolveTarget(config: MapFileConfig): MapFileTarget {
    const provider = withoutContents(config.provider);
    const vaultUrl = withoutContents(config.vaultUrl);
    const result = callRustCore<
      { target: MapFileTarget } | { problem: string }
    >('resolve_map_file_target', { provider, vaultUrl });
    if ('problem' in result) {
      throw new InvalidArgumentError(result.problem);
    }
    return result.target;
  }

  decideUpdate(
    existingContent: string | null,
    key: string,
    secretPath: string,
    { provider, vaultUrl }: MapFileTarget,
    mapFile: string,
  ): MapFileUpdateDecision {
    const decision = callRustCore<MapFileUpdateDecision | InvalidConfig>(
      'decide_map_file_update',
      {
        existingContent,
        key,
        secretPath,
        target: { provider, vaultUrl },
        mapFile,
      },
    );
    if (decision.kind === 'invalidConfig') {
      throw new InvalidArgumentError(decision.message);
    }
    return decision;
  }
}

// The core only needs the type of a value that is not text, and JSON cannot carry every value.
function withoutContents(value: unknown): unknown {
  if (Array.isArray(value)) {
    return [];
  }
  if (typeof value === 'object' && value !== null) {
    return {};
  }
  if (typeof value === 'number') {
    return Number(value !== 0);
  }
  return value;
}
