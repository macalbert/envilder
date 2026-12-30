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
  resolveTarget({ provider, vaultUrl }: MapFileConfig): MapFileTarget {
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
