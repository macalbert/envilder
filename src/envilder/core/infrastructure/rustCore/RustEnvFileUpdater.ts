import { EnvironmentFileError } from '../../domain/errors/DomainErrors.js';
import type { IEnvFileUpdater } from '../../domain/ports/IEnvFileUpdater.js';
import { callRustCoreWithExactText } from './RustCore.js';

export class RustEnvFileUpdater implements IEnvFileUpdater {
  update(
    existingContent: string | null,
    variables: Record<string, string>,
  ): string {
    // A list, not an object: it keeps the order the variables are appended in.
    const result = callRustCoreWithExactText<
      { content: string } | { problem: string }
    >('update_env_file', {
      existingContent,
      variables: Object.entries(variables).map(([key, value]) => ({
        key,
        value,
      })),
    });
    if ('problem' in result) {
      throw new EnvironmentFileError(result.problem);
    }
    return result.content;
  }
}
