import type { EnvFileEntry } from '../../domain/EnvFileComparison.js';
import type { IEnvFileParser } from '../../domain/ports/IEnvFileParser.js';
import { callRustCoreWithExactText } from './RustCore.js';

export class RustEnvFileParser implements IEnvFileParser {
  parse(content: string): Record<string, string> {
    // A plain object on purpose, as in dotenv: `__proto__` must vanish here
    // too, which is why the name rule rejects it.
    const variables: Record<string, string> = {};
    for (const { key, value } of this.parseEntries(content)) {
      variables[key] = value;
    }
    return variables;
  }

  parseEntries(content: string): EnvFileEntry[] {
    return callRustCoreWithExactText<{ entries: EnvFileEntry[] }>(
      'parse_env_file',
      { content },
    ).entries;
  }
}
