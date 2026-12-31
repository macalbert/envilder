import { inject, injectable } from 'inversify';
import type {
  EnvValueCheck,
  RemoteReading,
} from '../../domain/EnvFileComparison.js';
import { EnvironmentFileError } from '../../domain/errors/DomainErrors.js';
import type { IEnvFileComparer } from '../../domain/ports/IEnvFileComparer.js';
import type { ILogger } from '../../domain/ports/ILogger.js';
import type { ISecretMasker } from '../../domain/ports/ISecretMasker.js';
import type { ISecretProvider } from '../../domain/ports/ISecretProvider.js';
import type { ISecretResolutionRules } from '../../domain/ports/ISecretResolutionRules.js';
import type { IVariableStore } from '../../domain/ports/IVariableStore.js';
import { TYPES } from '../../types.js';
import {
  type SecretOutcome,
  SecretResolver,
} from '../secretResolution/SecretResolver.js';
import type { CompareEnvFileValuesCommand } from './CompareEnvFileValuesCommand.js';

/**
 * Compares the local value of each requested variable with its remote value
 * and reports only `matches`, `differs` or `unreadable`. Remote values are
 * read through the same resolver pull and exec use, so they reach the secret
 * masker, and are dropped as soon as they are compared. Neither value ever
 * reaches the result.
 */
@injectable()
export class CompareEnvFileValuesCommandHandler {
  private readonly secretResolver: SecretResolver;

  constructor(
    @inject(TYPES.ISecretProvider) secretProvider: ISecretProvider,
    @inject(TYPES.IVariableStore)
    private readonly variableStore: IVariableStore,
    @inject(TYPES.ILogger) logger: ILogger,
    @inject(TYPES.ISecretMasker) secretMasker: ISecretMasker,
    @inject(TYPES.IEnvFileComparer)
    private readonly envFileComparer: IEnvFileComparer,
    @inject(TYPES.ISecretResolutionRules)
    rules: ISecretResolutionRules,
  ) {
    this.secretResolver = new SecretResolver(
      secretProvider,
      logger,
      secretMasker,
      rules,
    );
  }

  async handle(command: CompareEnvFileValuesCommand): Promise<EnvValueCheck[]> {
    const mapping = await this.variableStore.getMapping(command.mapPath);
    const entries = await this.variableStore.readEnvironmentEntries(
      command.envFilePath,
    );
    if (entries === null) {
      throw new EnvironmentFileError(
        `Env file not found: ${command.envFilePath}`,
      );
    }
    const requested = new Set(command.variables);
    const selected = Object.fromEntries(
      Object.entries(mapping).filter(([variable]) => requested.has(variable)),
    );

    const { outcomes } = await this.secretResolver.resolve(selected);
    return this.envFileComparer.compareValues(
      entries,
      outcomes.map((outcome) =>
        toRemoteReading(outcome, selected[outcome.envVar]),
      ),
    );
  }
}

function toRemoteReading(outcome: SecretOutcome, path: string): RemoteReading {
  const variable = outcome.envVar;
  if (outcome.status === 'error') {
    const { reason } = outcome;
    return { variable, path, remote: { status: 'failed', reason } };
  }
  if (outcome.status === 'warning' && outcome.reason === 'not-found') {
    return { variable, path, remote: { status: 'absent' } };
  }
  const value = outcome.status === 'resolved' ? outcome.value : '';
  return { variable, path, remote: { status: 'read', value } };
}
