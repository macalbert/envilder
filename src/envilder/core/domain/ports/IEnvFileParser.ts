import type { EnvFileEntry } from '../EnvFileComparison.js';

export interface IEnvFileParser {
  parse(content: string): Record<string, string>;

  parseEntries(content: string): EnvFileEntry[];
}
