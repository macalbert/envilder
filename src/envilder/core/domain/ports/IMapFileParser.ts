import type { MapFileConfig, ParsedMapFile } from '../MapFileConfig.js';

/** Text that is not a map file, because it is not JSON. */
export type UnreadableMapFile = { kind: 'invalidJson' };

export interface IMapFileParser {
  /** Throws `InvalidArgumentError` when a variable name cannot be used. */
  parse(
    content: string,
  ): UnreadableMapFile | ({ kind: 'parsed' } & ParsedMapFile);
  /** The `$config` alone, whatever names the file declares. */
  readConfig(
    content: string,
  ): UnreadableMapFile | { kind: 'parsed'; config: MapFileConfig };
}
