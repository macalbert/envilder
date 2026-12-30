import type { MapFileConfig, ParsedMapFile } from '../MapFileConfig.js';

export type UnreadableMapFile = { kind: 'invalidJson' };

export interface IMapFileParser {
  parse(
    content: string,
  ): UnreadableMapFile | ({ kind: 'parsed' } & ParsedMapFile);
  readConfig(
    content: string,
  ): UnreadableMapFile | { kind: 'parsed'; config: MapFileConfig };
}
