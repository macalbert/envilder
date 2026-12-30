import { inject, injectable } from 'inversify';
import { EnvironmentFileError } from '../../domain/errors/DomainErrors.js';
import type {
  IMapFileValidator,
  MapFileViolation,
} from '../../domain/ports/IMapFileValidator.js';
import type { IVariableStore } from '../../domain/ports/IVariableStore.js';
import { TYPES } from '../../types.js';
import type { ValidateMapFileCommand } from './ValidateMapFileCommand.js';

/**
 * Checks a map file without calling any provider: the JSON parses, the
 * document matches `spec/map-file.v1.json`, and the provider configuration
 * it resolves to (flags over `$config`) is coherent. Returns every violation
 * found, an empty list when the file is usable. Only the file is read, and no
 * mapped value ever reaches a violation.
 */
@injectable()
export class ValidateMapFileCommandHandler {
  constructor(
    @inject(TYPES.IVariableStore)
    private readonly variableStore: IVariableStore,
    @inject(TYPES.IMapFileValidator)
    private readonly mapFileValidator: IMapFileValidator,
  ) {}

  async handle(command: ValidateMapFileCommand): Promise<MapFileViolation[]> {
    const content = await this.variableStore.readMapFileContent(
      command.mapPath,
    );
    if (content === null) {
      throw new EnvironmentFileError(
        `Failed to read map file: ${command.mapPath}`,
      );
    }

    return this.mapFileValidator.validate(content, command.mapPath, {
      overrides: command.overrides,
      supportedProviders: command.supportedProviders,
    });
  }
}
