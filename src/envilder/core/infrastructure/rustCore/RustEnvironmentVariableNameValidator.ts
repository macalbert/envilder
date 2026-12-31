import type { IEnvironmentVariableNameValidator } from '../../domain/ports/IEnvironmentVariableNameValidator.js';
import { callRustCore } from './RustCore.js';

export class RustEnvironmentVariableNameValidator
  implements IEnvironmentVariableNameValidator
{
  findViolation(name: string): string | undefined {
    return callRustCore<{ violation?: string }>(
      'validate_environment_variable_name',
      { name },
    ).violation;
  }
}
