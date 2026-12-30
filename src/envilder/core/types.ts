export const DOMAIN = {
  ILogger: Symbol.for('ILogger'),
  ISecretProvider: Symbol.for('ISecretProvider'),
  ISecretMasker: Symbol.for('ISecretMasker'),
  IVariableStore: Symbol.for('IVariableStore'),
  IMapFileValidator: Symbol.for('IMapFileValidator'),
  IMapFileParser: Symbol.for('IMapFileParser'),
  IEnvFileParser: Symbol.for('IEnvFileParser'),
  IEnvFileUpdater: Symbol.for('IEnvFileUpdater'),
  IChildProcessRules: Symbol.for('IChildProcessRules'),
  ISecretPushPlanner: Symbol.for('ISecretPushPlanner'),
  ISecretResolutionRules: Symbol.for('ISecretResolutionRules'),
  IEnvFileComparer: Symbol.for('IEnvFileComparer'),
  IMapFileUpdater: Symbol.for('IMapFileUpdater'),
  IEnvironmentVariableNameValidator: Symbol.for(
    'IEnvironmentVariableNameValidator',
  ),
  IProcessRunner: Symbol.for('IProcessRunner'),
  IProcessContext: Symbol.for('IProcessContext'),
  IEnvironmentExporter: Symbol.for('IEnvironmentExporter'),
};

export const APPLICATION = {
  PullSecretsToEnvCommandHandler: Symbol.for('PullSecretsToEnvCommandHandler'),
  PushEnvToSecretsCommandHandler: Symbol.for('PushEnvToSecretsCommandHandler'),
  PushSingleCommandHandler: Symbol.for('PushSingleCommandHandler'),
  DispatchActionCommandHandler: Symbol.for('DispatchActionCommandHandler'),
  ExecWithSecretsCommandHandler: Symbol.for('ExecWithSecretsCommandHandler'),
  ExportSecretsToEnvironmentCommandHandler: Symbol.for(
    'ExportSecretsToEnvironmentCommandHandler',
  ),
  ValidateMapFileCommandHandler: Symbol.for('ValidateMapFileCommandHandler'),
  ValidateRemoteKeysCommandHandler: Symbol.for(
    'ValidateRemoteKeysCommandHandler',
  ),
  ValidateEnvFileKeysCommandHandler: Symbol.for(
    'ValidateEnvFileKeysCommandHandler',
  ),
  CompareEnvFileValuesCommandHandler: Symbol.for(
    'CompareEnvFileValuesCommandHandler',
  ),
};

export const INFRASTRUCTURE = {
  // Currently empty - Infrastructure implements domain ports
  // Add infrastructure-specific services here if needed
};

// Legacy TYPES object for backward compatibility (can be removed once all imports are updated)
export const TYPES = {
  ...DOMAIN,
  ...APPLICATION,
  ...INFRASTRUCTURE,
};
