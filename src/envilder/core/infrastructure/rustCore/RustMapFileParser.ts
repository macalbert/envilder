import { InvalidArgumentError } from '../../domain/errors/DomainErrors.js';
import type {
  MapFileConfig,
  ParsedMapFile,
} from '../../domain/MapFileConfig.js';
import type {
  IMapFileParser,
  UnreadableMapFile,
} from '../../domain/ports/IMapFileParser.js';
import { callRustCore } from './RustCore.js';

type InvalidName = { kind: 'invalidName'; message: string };

export class RustMapFileParser implements IMapFileParser {
  parse(
    content: string,
  ): UnreadableMapFile | ({ kind: 'parsed' } & ParsedMapFile) {
    const result = callRustCore<
      UnreadableMapFile | InvalidName | ({ kind: 'parsed' } & ParsedMapFile)
    >('read_map_file_mappings', { content });
    if (result.kind === 'invalidName') {
      throw new InvalidArgumentError(result.message);
    }
    return result;
  }

  readConfig(
    content: string,
  ): UnreadableMapFile | { kind: 'parsed'; config: MapFileConfig } {
    return callRustCore('read_map_file_config', { content });
  }
}
