import type { Container } from 'inversify';

import { DispatchActionCommandHandler } from '../../core/application/dispatch/DispatchActionCommandHandler.js';
import { PullSecretsToEnvCommandHandler } from '../../core/application/pullSecretsToEnv/PullSecretsToEnvCommandHandler.js';
import { PushEnvToSecretsCommandHandler } from '../../core/application/pushEnvToSecrets/PushEnvToSecretsCommandHandler.js';
import { PushSingleCommandHandler } from '../../core/application/pushSingle/PushSingleCommandHandler.js';
import {
  DependencyMissingError,
  type DomainError,
  InvalidArgumentError,
} from '../../core/domain/errors/DomainErrors.js';
import type { MapFileConfig } from '../../core/domain/MapFileConfig.js';
import type { IChildProcessRules } from '../../core/domain/ports/IChildProcessRules.js';
import type { IEnvFileParser } from '../../core/domain/ports/IEnvFileParser.js';
import type { IEnvFileUpdater } from '../../core/domain/ports/IEnvFileUpdater.js';
import type { IEnvironmentVariableNameValidator } from '../../core/domain/ports/IEnvironmentVariableNameValidator.js';
import type { ILogger } from '../../core/domain/ports/ILogger.js';
import type { IMapFileParser } from '../../core/domain/ports/IMapFileParser.js';
import type { IMapFileUpdater } from '../../core/domain/ports/IMapFileUpdater.js';
import type { ISecretMasker } from '../../core/domain/ports/ISecretMasker.js';
import type { ISecretProvider } from '../../core/domain/ports/ISecretProvider.js';
import type { ISecretPushPlanner } from '../../core/domain/ports/ISecretPushPlanner.js';
import type { ISecretResolutionRules } from '../../core/domain/ports/ISecretResolutionRules.js';
import type { IVariableStore } from '../../core/domain/ports/IVariableStore.js';
import { createAwsSecretProvider } from '../../core/infrastructure/aws/AwsSecretProviderFactory.js';
import { createAzureSecretProvider } from '../../core/infrastructure/azure/AzureSecretProviderFactory.js';
import { NoOpSecretMasker } from '../../core/infrastructure/github/NoOpSecretMasker.js';
import { ConsoleLogger } from '../../core/infrastructure/logger/ConsoleLogger.js';
import { RustChildProcessRules } from '../../core/infrastructure/rustCore/RustChildProcessRules.js';
import { RustEnvFileParser } from '../../core/infrastructure/rustCore/RustEnvFileParser.js';
import { RustEnvFileUpdater } from '../../core/infrastructure/rustCore/RustEnvFileUpdater.js';
import { RustEnvironmentVariableNameValidator } from '../../core/infrastructure/rustCore/RustEnvironmentVariableNameValidator.js';
import { RustMapFileParser } from '../../core/infrastructure/rustCore/RustMapFileParser.js';
import { RustMapFileUpdater } from '../../core/infrastructure/rustCore/RustMapFileUpdater.js';
import {
  type ProviderProblem,
  selectProvider,
} from '../../core/infrastructure/rustCore/RustProviderSelector.js';
import { RustSecretPushPlanner } from '../../core/infrastructure/rustCore/RustSecretPushPlanner.js';
import { RustSecretResolutionRules } from '../../core/infrastructure/rustCore/RustSecretResolutionRules.js';
import { FileVariableStore } from '../../core/infrastructure/variableStore/FileVariableStore.js';
import { TYPES } from '../../core/types.js';

type ProviderFactory = (
  config: MapFileConfig,
  logger: ILogger,
) => ISecretProvider;

const providerFactories: Record<string, ProviderFactory> = {
  aws: (config, logger) => createAwsSecretProvider(config, logger),
  azure: ({ vaultUrl = '' }) => createAzureSecretProvider(vaultUrl),
};

/** The providers the CLI and the GitHub Action can resolve secrets from. */
export const SUPPORTED_PROVIDERS: readonly string[] =
  Object.keys(providerFactories);

export function configureInfrastructureServices(
  container: Container,
  config: MapFileConfig = {},
): void {
  if (!container.isBound(TYPES.ILogger)) {
    container.bind<ILogger>(TYPES.ILogger).to(ConsoleLogger).inSingletonScope();
  }

  const logger = container.get<ILogger>(TYPES.ILogger);

  if (!container.isBound(TYPES.IEnvironmentVariableNameValidator)) {
    container
      .bind<IEnvironmentVariableNameValidator>(
        TYPES.IEnvironmentVariableNameValidator,
      )
      .to(RustEnvironmentVariableNameValidator)
      .inSingletonScope();
  }

  if (!container.isBound(TYPES.IMapFileParser)) {
    container
      .bind<IMapFileParser>(TYPES.IMapFileParser)
      .to(RustMapFileParser)
      .inSingletonScope();
  }

  if (!container.isBound(TYPES.IMapFileUpdater)) {
    container
      .bind<IMapFileUpdater>(TYPES.IMapFileUpdater)
      .to(RustMapFileUpdater)
      .inSingletonScope();
  }

  if (!container.isBound(TYPES.IEnvFileParser)) {
    container
      .bind<IEnvFileParser>(TYPES.IEnvFileParser)
      .to(RustEnvFileParser)
      .inSingletonScope();
  }

  if (!container.isBound(TYPES.IEnvFileUpdater)) {
    container
      .bind<IEnvFileUpdater>(TYPES.IEnvFileUpdater)
      .to(RustEnvFileUpdater)
      .inSingletonScope();
  }

  if (!container.isBound(TYPES.IChildProcessRules)) {
    container
      .bind<IChildProcessRules>(TYPES.IChildProcessRules)
      .to(RustChildProcessRules)
      .inSingletonScope();
  }

  if (!container.isBound(TYPES.ISecretResolutionRules)) {
    container
      .bind<ISecretResolutionRules>(TYPES.ISecretResolutionRules)
      .to(RustSecretResolutionRules)
      .inSingletonScope();
  }

  if (!container.isBound(TYPES.ISecretPushPlanner)) {
    container
      .bind<ISecretPushPlanner>(TYPES.ISecretPushPlanner)
      .to(RustSecretPushPlanner)
      .inSingletonScope();
  }

  if (!container.isBound(TYPES.IVariableStore)) {
    container
      .bind<IVariableStore>(TYPES.IVariableStore)
      .to(FileVariableStore)
      .inSingletonScope();
  }

  if (!container.isBound(TYPES.ISecretMasker)) {
    container
      .bind<ISecretMasker>(TYPES.ISecretMasker)
      .to(NoOpSecretMasker)
      .inSingletonScope();
  }

  const { provider, problem } = selectProvider(config, SUPPORTED_PROVIDERS);

  if (config.profile && provider !== 'aws') {
    logger.warn(
      `--profile is only supported with the aws provider` +
        ` and will be ignored` +
        ` (current provider: ${provider}).`,
    );
  }

  if (problem) {
    throw toDomainError(problem);
  }
  const secretProvider = providerFactories[provider](config, logger);

  container
    .bind<ISecretProvider>(TYPES.ISecretProvider)
    .toConstantValue(secretProvider);
}

function toDomainError({ kind, message }: ProviderProblem): DomainError {
  return kind === 'missingField'
    ? new DependencyMissingError(message)
    : new InvalidArgumentError(message);
}

export function configureApplicationServices(container: Container): void {
  container
    .bind<PullSecretsToEnvCommandHandler>(TYPES.PullSecretsToEnvCommandHandler)
    .to(PullSecretsToEnvCommandHandler)
    .inTransientScope();

  container
    .bind<PushEnvToSecretsCommandHandler>(TYPES.PushEnvToSecretsCommandHandler)
    .to(PushEnvToSecretsCommandHandler)
    .inTransientScope();

  container
    .bind<PushSingleCommandHandler>(TYPES.PushSingleCommandHandler)
    .to(PushSingleCommandHandler)
    .inTransientScope();

  container
    .bind<DispatchActionCommandHandler>(TYPES.DispatchActionCommandHandler)
    .to(DispatchActionCommandHandler)
    .inTransientScope();
}
