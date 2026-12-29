/**
 * The messages that report a provider configuration that cannot work, for the
 * provider wiring (pull, push, exec). The map file check describes the same
 * problems from the shared core (`provider_configuration.rs`): keep the wording
 * in step until the wiring uses the core as well.
 */

export const DEFAULT_PROVIDER = 'aws';

const PROVIDER_LABELS: Readonly<Record<string, string>> = {
  aws: 'AWS',
  azure: 'Azure',
  gcp: 'GCP',
  hashicorp: 'HashiCorp',
  file: 'file',
};

const FIELD_FLAGS: Readonly<Record<string, string>> = {
  profile: '--profile',
  vaultUrl: '--vault-url',
};

export function unsupportedProviderMessage(
  provider: string,
  supportedProviders: readonly string[],
): string {
  return (
    `Unsupported provider: ${provider}.` +
    ` Supported providers:` +
    ` ${supportedProviders.join(', ')}`
  );
}

export function requiredFieldMessage(field: string, provider: string): string {
  const flag = FIELD_FLAGS[field];
  return (
    `${field} is required when using` +
    ` ${PROVIDER_LABELS[provider] ?? provider} provider.` +
    ` Set it in $config.${field} in your map file` +
    (flag === undefined ? '.' : ` or via ${flag} flag.`)
  );
}
