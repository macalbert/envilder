import type { EnvFileEntry } from '../EnvFileComparison.js';

/** Reads the content of a `.env` file as dotenv does, plus `/` in keys. */
export interface IEnvFileParser {
  /** The variables the file loads: a repeated key keeps its last value. */
  parse(content: string): Record<string, string>;

  /** Every assignment in file order, repeated keys included. */
  parseEntries(content: string): EnvFileEntry[];
}
