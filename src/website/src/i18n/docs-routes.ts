export const docsRouteKeys = [
  'hub',
  'getting-started',
  'ai-assistants',
  'alternatives',
  'guide-ssm-to-env',
  'guide-azure-key-vault-to-env',
  'guide-github-actions-ssm',
  'guide-dotnet-parameter-store',
  'guide-localstack-integration-tests',
  'guide-ai-coding-agents-env',
  'security',
  'aws-ssm',
  'azure-key-vault',
  'custom-provider',
  'map-file',
  'cli-pull',
  'cli-push',
  'cli-exec',
  'cli-validate',
  'github-action',
  'sdk-dotnet',
  'sdk-python',
  'sdk-nodejs',
  'troubleshoot-sso-session-expired',
  'troubleshoot-parameter-not-found',
  'troubleshoot-ssm-access-denied',
] as const;

export type DocsRouteKey = (typeof docsRouteKeys)[number];
export type DocsArticleRouteKey = Exclude<DocsRouteKey, 'hub'>;

export interface DocsRoute {
  key: DocsRouteKey;
  path: string;
  navGroup:
    | 'gettingStarted'
    | 'guides'
    | 'providers'
    | 'cli'
    | 'githubAction'
    | 'sdks'
    | 'troubleshooting';
  legacyHashes: readonly string[];
}

export const docsRouteManifest = [
  {
    key: 'hub',
    path: '/docs/',
    navGroup: 'gettingStarted',
    legacyHashes: [],
  },
  {
    key: 'getting-started',
    path: '/docs/getting-started/',
    navGroup: 'gettingStarted',
    legacyHashes: ['overview', 'requirements', 'installation'],
  },
  {
    key: 'ai-assistants',
    path: '/docs/ai-assistants/',
    navGroup: 'gettingStarted',
    legacyHashes: [],
  },
  {
    key: 'alternatives',
    path: '/docs/alternatives/',
    navGroup: 'gettingStarted',
    legacyHashes: [],
  },
  {
    key: 'guide-ssm-to-env',
    path: '/docs/guides/ssm-to-env/',
    navGroup: 'guides',
    legacyHashes: [],
  },
  {
    key: 'guide-azure-key-vault-to-env',
    path: '/docs/guides/azure-key-vault-to-env/',
    navGroup: 'guides',
    legacyHashes: [],
  },
  {
    key: 'guide-github-actions-ssm',
    path: '/docs/guides/github-actions-ssm/',
    navGroup: 'guides',
    legacyHashes: [],
  },
  {
    key: 'guide-dotnet-parameter-store',
    path: '/docs/guides/dotnet-parameter-store/',
    navGroup: 'guides',
    legacyHashes: [],
  },
  {
    key: 'guide-localstack-integration-tests',
    path: '/docs/guides/localstack-integration-tests/',
    navGroup: 'guides',
    legacyHashes: [],
  },
  {
    key: 'guide-ai-coding-agents-env',
    path: '/docs/guides/ai-coding-agents-env/',
    navGroup: 'guides',
    legacyHashes: [],
  },
  {
    key: 'security',
    path: '/docs/security/',
    navGroup: 'gettingStarted',
    legacyHashes: [],
  },
  {
    key: 'aws-ssm',
    path: '/docs/providers/aws-ssm/',
    navGroup: 'providers',
    legacyHashes: ['aws-setup'],
  },
  {
    key: 'azure-key-vault',
    path: '/docs/providers/azure-key-vault/',
    navGroup: 'providers',
    legacyHashes: ['azure-setup'],
  },
  {
    key: 'custom-provider',
    path: '/docs/providers/custom/',
    navGroup: 'providers',
    legacyHashes: [],
  },
  {
    key: 'map-file',
    path: '/docs/map-file/',
    navGroup: 'cli',
    legacyHashes: ['mapping-file', 'config-priority'],
  },
  {
    key: 'cli-pull',
    path: '/docs/cli/pull/',
    navGroup: 'cli',
    legacyHashes: ['pull-command'],
  },
  {
    key: 'cli-push',
    path: '/docs/cli/push/',
    navGroup: 'cli',
    legacyHashes: ['push-command', 'push-single'],
  },
  {
    key: 'cli-exec',
    path: '/docs/cli/exec/',
    navGroup: 'cli',
    legacyHashes: [],
  },
  {
    key: 'cli-validate',
    path: '/docs/cli/validate/',
    navGroup: 'cli',
    legacyHashes: [],
  },
  {
    key: 'github-action',
    path: '/docs/github-action/',
    navGroup: 'githubAction',
    legacyHashes: [],
  },
  {
    key: 'sdk-dotnet',
    path: '/docs/sdks/dotnet/',
    navGroup: 'sdks',
    legacyHashes: ['sdk-dotnet'],
  },
  {
    key: 'sdk-python',
    path: '/docs/sdks/python/',
    navGroup: 'sdks',
    legacyHashes: ['sdk-python'],
  },
  {
    key: 'sdk-nodejs',
    path: '/docs/sdks/nodejs/',
    navGroup: 'sdks',
    legacyHashes: ['sdk-nodejs'],
  },
  {
    key: 'troubleshoot-sso-session-expired',
    path: '/docs/troubleshooting/sso-session-expired/',
    navGroup: 'troubleshooting',
    legacyHashes: [],
  },
  {
    key: 'troubleshoot-parameter-not-found',
    path: '/docs/troubleshooting/parameter-not-found/',
    navGroup: 'troubleshooting',
    legacyHashes: [],
  },
  {
    key: 'troubleshoot-ssm-access-denied',
    path: '/docs/troubleshooting/ssm-access-denied/',
    navGroup: 'troubleshooting',
    legacyHashes: [],
  },
] as const satisfies readonly DocsRoute[];

/** Docs navigation sections, in display order, shared by the sidebar and the navbar. */
export const docsNavGroups = [
  { key: 'gettingStarted', labelKey: 'navGettingStarted' },
  { key: 'guides', labelKey: 'navGuides' },
  { key: 'providers', labelKey: 'navProviders' },
  { key: 'cli', labelKey: 'sidebarCli' },
  { key: 'githubAction', labelKey: 'sidebarGha' },
  { key: 'sdks', labelKey: 'sidebarSdks' },
  { key: 'troubleshooting', labelKey: 'navTroubleshooting' },
] as const satisfies readonly {
  key: DocsRoute['navGroup'];
  labelKey: string;
}[];

export const docsArticleRoutes = docsRouteManifest.filter(
  (route) => route.key !== 'hub',
);

export function getDocsRoute(key: DocsRouteKey) {
  return docsRouteManifest.find((route) => route.key === key);
}

export function getDocsArticleRoute(key: string) {
  return docsRouteManifest.find(
    (
      route,
    ): route is (typeof docsRouteManifest)[number] & {
      key: DocsArticleRouteKey;
    } =>
      (route.key === key || route.path.replace(/^\/docs\/|\/$/g, '') === key) &&
      route.key !== 'hub',
  );
}

export function resolveLegacyDocsHash(hash: string) {
  const normalizedHash = hash.replace(/^#/, '').toLowerCase();

  if (normalizedHash.startsWith('gha-')) {
    return getDocsRoute('github-action');
  }

  return docsRouteManifest.find((route) =>
    route.legacyHashes.includes(normalizedHash),
  );
}
