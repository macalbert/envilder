import * as fs from 'node:fs/promises';
import { inject, injectable } from 'inversify';
import type { EnvFileEntry } from '../../domain/EnvFileComparison.js';
import {
  EnvironmentVariableName,
  isPortableEnvFileName,
  nonPortableEnvFileNamesMessage,
} from '../../domain/EnvironmentVariableName.js';
import {
  DependencyMissingError,
  EnvironmentFileError,
} from '../../domain/errors/DomainErrors.js';
import type {
  MapFileConfig,
  ParsedMapFile,
} from '../../domain/MapFileConfig.js';
import type { IEnvFileParser } from '../../domain/ports/IEnvFileParser.js';
import type { IEnvFileUpdater } from '../../domain/ports/IEnvFileUpdater.js';
import type { IEnvironmentVariableNameValidator } from '../../domain/ports/IEnvironmentVariableNameValidator.js';
import type { ILogger } from '../../domain/ports/ILogger.js';
import type { IMapFileParser } from '../../domain/ports/IMapFileParser.js';
import type { IVariableStore } from '../../domain/ports/IVariableStore.js';
import { TYPES } from '../../types.js';
import { RustMapFileParser } from '../rustCore/RustMapFileParser.js';

@injectable()
export class FileVariableStore implements IVariableStore {
  private logger: ILogger;

  constructor(
    @inject(TYPES.ILogger) logger: ILogger,
    @inject(TYPES.IEnvironmentVariableNameValidator)
    private readonly nameValidator: IEnvironmentVariableNameValidator,
    @inject(TYPES.IMapFileParser)
    private readonly mapFileParser: IMapFileParser,
    @inject(TYPES.IEnvFileParser)
    private readonly envFileParser: IEnvFileParser,
    @inject(TYPES.IEnvFileUpdater)
    private readonly envFileUpdater: IEnvFileUpdater,
  ) {
    if (!logger) {
      throw new DependencyMissingError('Logger must be specified');
    }
    this.logger = logger;
  }

  async getMapping(source: string): Promise<Record<string, string>> {
    const { mappings } = await this.getParsedMapping(source);
    return mappings;
  }

  async getParsedMapping(source: string): Promise<ParsedMapFile> {
    const parsed = this.mapFileParser.parse(await readMapFileText(source));
    if (parsed.kind === 'invalidJson') {
      this.logger.error(`Error parsing JSON from ${source}`);
      throw invalidMapFileJson(source);
    }
    // Null-prototype: the keys come from the file and are untrusted.
    const mappings: Record<string, string> = Object.assign(
      Object.create(null),
      parsed.mappings,
    );
    return { config: parsed.config, mappings };
  }

  async readMapFileContent(source: string): Promise<string | null> {
    try {
      return await fs.readFile(source, 'utf-8');
    } catch (error) {
      if (isErrnoCode(error, 'ENOENT')) {
        return null;
      }
      throw new EnvironmentFileError(`Failed to read map file: ${source}`);
    }
  }

  async writeMapFileContent(
    destination: string,
    content: string,
  ): Promise<void> {
    try {
      await fs.writeFile(destination, content, 'utf-8');
    } catch (error) {
      if (isErrnoCode(error, 'ENOENT')) {
        throw new EnvironmentFileError(
          `Cannot write map file ${destination}: its directory does not exist`,
        );
      }
      const reason = error instanceof Error ? error.message : String(error);
      throw new EnvironmentFileError(
        `Failed to write map file ${destination}: ${reason}`,
      );
    }
  }

  async restoreMapFile(
    destination: string,
    original: string | null,
  ): Promise<void> {
    if (original !== null) {
      await this.writeMapFileContent(destination, original);
      return;
    }
    try {
      await fs.unlink(destination);
    } catch (error) {
      if (!isErrnoCode(error, 'ENOENT')) {
        throw error;
      }
    }
  }

  async getEnvironment(source: string): Promise<Record<string, string>> {
    // Null-prototype for the same reason as the parsed mappings: callers
    // assign resolved secrets straight into this map, and a plain object
    // would route a prototype-shadowing key through an inherited setter.
    const envVariables: Record<string, string> = Object.create(null);
    try {
      await fs.access(source);
    } catch {
      return envVariables;
    }
    const existingEnvContent = await fs.readFile(source, 'utf-8');
    const parsedEnv = this.envFileParser.parse(existingEnvContent);
    Object.assign(envVariables, parsedEnv);

    return envVariables;
  }

  async readEnvironmentEntries(source: string): Promise<EnvFileEntry[] | null> {
    try {
      return this.envFileParser.parseEntries(
        await fs.readFile(source, 'utf-8'),
      );
    } catch (error) {
      if (isErrnoCode(error, 'ENOENT')) {
        return null;
      }
      throw new EnvironmentFileError(`Failed to read env file: ${source}`);
    }
  }

  async saveEnvironment(
    destination: string,
    envVariables: Record<string, string>,
  ): Promise<void> {
    for (const key of Object.keys(envVariables)) {
      EnvironmentVariableName.parse(key, this.nameValidator);
    }
    this.warnAboutNonPortableNames(Object.keys(envVariables));

    const envContent = this.envFileUpdater.update(
      await this.readExistingEnvContent(destination),
      envVariables,
    );

    try {
      await fs.writeFile(destination, envContent);
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : String(error);
      this.logger.error(`Failed to write environment file: ${errorMessage}`);
      throw new EnvironmentFileError(
        `Failed to write environment file: ${errorMessage}`,
      );
    }
  }

  private warnAboutNonPortableNames(names: string[]): void {
    const nonPortable = names.filter((name) => !isPortableEnvFileName(name));
    if (nonPortable.length > 0) {
      this.logger.warn(nonPortableEnvFileNamesMessage(nonPortable));
    }
  }

  private async readExistingEnvContent(
    destination: string,
  ): Promise<string | null> {
    try {
      return await fs.readFile(destination, 'utf-8');
    } catch (error) {
      if (
        error instanceof Error &&
        (error as NodeJS.ErrnoException).code === 'ENOENT'
      ) {
        return null;
      }
      const message = error instanceof Error ? error.message : String(error);
      this.logger.error(`Failed to read environment file: ${message}`);
      throw new EnvironmentFileError(
        `Failed to read environment file: ${message}`,
      );
    }
  }
}

function isErrnoCode(error: unknown, code: string): boolean {
  return (
    error instanceof Error && (error as NodeJS.ErrnoException).code === code
  );
}

export async function readMapFileConfig(
  mapPath: string,
): Promise<MapFileConfig> {
  const parsed = new RustMapFileParser().readConfig(
    await readMapFileText(mapPath),
  );
  if (parsed.kind === 'invalidJson') {
    throw invalidMapFileJson(mapPath);
  }
  return parsed.config;
}

async function readMapFileText(mapPath: string): Promise<string> {
  try {
    return await fs.readFile(mapPath, 'utf-8');
  } catch {
    throw new EnvironmentFileError(`Failed to read map file: ${mapPath}`);
  }
}

function invalidMapFileJson(mapPath: string): EnvironmentFileError {
  return new EnvironmentFileError(
    `Invalid JSON in parameter map file: ${mapPath}`,
  );
}
