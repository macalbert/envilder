import { inject, injectable } from 'inversify';
import { EnvironmentVariable } from '../../domain/EnvironmentVariable.js';
import type { ILogger } from '../../domain/ports/ILogger.js';
import type { ISecretProvider } from '../../domain/ports/ISecretProvider.js';
import type { ISecretPushPlanner } from '../../domain/ports/ISecretPushPlanner.js';
import type { IVariableStore } from '../../domain/ports/IVariableStore.js';
import { TYPES } from '../../types.js';
import type { PushEnvToSecretsCommand } from './PushEnvToSecretsCommand.js';

@injectable()
export class PushEnvToSecretsCommandHandler {
  constructor(
    @inject(TYPES.ISecretProvider)
    private readonly secretProvider: ISecretProvider,
    @inject(TYPES.IVariableStore)
    private readonly variableStore: IVariableStore,
    @inject(TYPES.ILogger) private readonly logger: ILogger,
    @inject(TYPES.ISecretPushPlanner)
    private readonly planner: ISecretPushPlanner,
  ) {}

  /**
   * Handles the PushEnvToSecretsCommand which imports environment variables
   * from a local file and pushes them to the secret store.
   * Uses a map file to determine the secret path for each environment variable.
   *
   * @param command - The PushEnvToSecretsCommand containing mapPath and envFilePath
   */
  async handle(command: PushEnvToSecretsCommand): Promise<void> {
    try {
      this.logger.info(
        `Starting push operation from '${command.envFilePath}' using map '${command.mapPath}'`,
      );
      const config = await this.loadConfiguration(command);
      const validatedPaths = this.validateAndGroupByPath(config);
      await this.pushParametersToStore(validatedPaths);

      this.logger.info(
        `Successfully pushed environment variables from '${command.envFilePath}' to secret store.`,
      );
    } catch (error) {
      const errorMessage = this.getErrorMessage(error);
      this.logger.error(`Failed to push environment file: ${errorMessage}`);
      throw error;
    }
  }

  private async loadConfiguration(command: PushEnvToSecretsCommand): Promise<{
    paramMap: Record<string, string>;
    envVariables: Record<string, string>;
  }> {
    this.logger.info(`Loading parameter map from '${command.mapPath}'`);
    const paramMap = await this.variableStore.getMapping(command.mapPath);

    this.logger.info(
      `Loading environment variables from '${command.envFilePath}'`,
    );
    const envVariables = await this.variableStore.getEnvironment(
      command.envFilePath,
    );

    this.logger.info(
      `Found ${Object.keys(paramMap).length} parameter mappings in map file`,
    );
    this.logger.info(
      `Found ${Object.keys(envVariables).length} environment variables in env file`,
    );

    return { paramMap, envVariables };
  }

  /**
   * Groups the variables by secret path. Throws when two variables give one
   * path different values.
   */
  private validateAndGroupByPath(config: {
    paramMap: Record<string, string>;
    envVariables: Record<string, string>;
  }): Map<string, { value: string; sourceKeys: readonly string[] }> {
    const { paramMap, envVariables } = config;
    const { warnings, conflict, secrets } = this.planner.plan(
      paramMap,
      envVariables,
    );
    for (const warning of warnings) {
      this.logger.warn(warning);
    }
    if (conflict !== undefined) {
      throw new Error(conflict);
    }

    this.logger.info(
      `Validated ${Object.keys(paramMap).length} environment variables mapping to ${secrets.length} unique secrets`,
    );

    return new Map(
      secrets.map(({ path, variables }) => [
        path,
        { value: envVariables[variables[0]], sourceKeys: variables },
      ]),
    );
  }

  private async pushParametersToStore(
    pathToValueMap: Map<
      string,
      { value: string; sourceKeys: readonly string[] }
    >,
  ): Promise<void> {
    const pathsToProcess = Array.from(pathToValueMap.keys());
    this.logger.info(`Processing ${pathsToProcess.length} unique secrets`);

    // Process secrets in parallel with retry logic for throttling errors
    const parameterProcessingPromises = Array.from(
      pathToValueMap.entries(),
    ).map(([secretPath, { value, sourceKeys }]) => {
      return this.retryWithBackoff(() =>
        this.pushParameter(secretPath, value, sourceKeys),
      );
    });

    await Promise.all(parameterProcessingPromises);
  }

  private async pushParameter(
    secretPath: string,
    value: string,
    sourceKeys: readonly string[],
  ): Promise<void> {
    await this.secretProvider.setSecret(secretPath, value);

    const keysDescription =
      sourceKeys.length > 1 ? sourceKeys.join(', ') : sourceKeys[0];

    this.logger.info(
      `Pushed ${keysDescription}=${EnvironmentVariable.maskSecretValue(value)} to secret store at path ${EnvironmentVariable.maskSecretPath(secretPath)}`,
    );
  }

  /**
   * Retries an async operation with exponential backoff and jitter.
   * Handles throttling errors from cloud providers.
   */
  private async retryWithBackoff<T>(
    operation: () => Promise<T>,
    maxRetries = 5,
    baseDelayMs = 100,
  ): Promise<T> {
    let lastError: unknown;

    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      try {
        return await operation();
      } catch (error) {
        lastError = error;

        const isThrottlingError =
          typeof error === 'object' &&
          error !== null &&
          (('name' in error &&
            (error.name === 'TooManyUpdates' ||
              error.name === 'ThrottlingException' ||
              error.name === 'TooManyRequestsException')) ||
            ('statusCode' in error && error.statusCode === 429));

        if (!isThrottlingError || attempt === maxRetries) {
          throw error;
        }

        const exponentialDelay = baseDelayMs * 2 ** attempt;
        const jitter = Math.random() * exponentialDelay * 0.5; // 0-50% jitter
        const delayMs = exponentialDelay + jitter;

        await new Promise((resolve) => setTimeout(resolve, delayMs));
      }
    }

    throw lastError;
  }

  private getErrorMessage(error: unknown): string {
    if (error instanceof Error) {
      return error.message;
    }

    if (typeof error === 'string') {
      return error;
    }

    if (error === null) {
      return 'Unknown error (null)';
    }

    if (error === undefined) {
      return 'Unknown error (undefined)';
    }

    if (typeof error === 'object') {
      const awsError = error as {
        name?: string;
        message?: string;
        code?: string;
      };
      if (awsError.name) {
        return awsError.message
          ? `${awsError.name}: ${awsError.message}`
          : awsError.name;
      }

      const safeFields: string[] = [];
      if (awsError.code) safeFields.push(`code: ${awsError.code}`);
      if (awsError.message) safeFields.push(`message: ${awsError.message}`);

      if (safeFields.length > 0) {
        return `Object error (${safeFields.join(', ')})`;
      }

      return `Object error: ${Object.keys(error as object).join(', ')}`;
    }

    return `Unknown error: ${String(error)}`;
  }
}
