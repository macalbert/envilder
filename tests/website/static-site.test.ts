import { readFileSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  docsArticleRoutes,
  docsRouteManifest,
} from '../../src/website/src/i18n/docs-routes';
import { localizedLanguages } from '../../src/website/src/i18n/utils';

const siteUrl = 'https://envilder.com';
const distDirectory = resolve(__dirname, '../../src/website/dist');
const localizedDocsPages = docsRouteManifest.flatMap((route) =>
  ['en', 'ca', 'es'].map((lang) => {
    const routeDirectory =
      route.path === '/docs/'
        ? 'docs'
        : `docs/${route.path.replace(/^\/docs\/|\/$/g, '')}`;
    const localeDirectory =
      lang === 'en' ? routeDirectory : `${lang}/${routeDirectory}`;
    const path = lang === 'en' ? route.path : `/${lang}${route.path}`;

    return {
      file: `${localeDirectory}/index.html`,
      path,
      lang,
    };
  }),
);
const englishDocsPages = localizedDocsPages.filter(
  (page) => page.lang === 'en',
);
const translatedDocsPages = localizedDocsPages.filter(
  (page) => page.lang !== 'en',
);
const indexablePages = [
  { file: 'index.html', path: '/', lang: 'en' },
  { file: 'ca/index.html', path: '/ca/', lang: 'ca' },
  { file: 'es/index.html', path: '/es/', lang: 'es' },
  ...englishDocsPages,
  { file: 'changelog/index.html', path: '/changelog/', lang: 'en' },
];

function readDistFile(file: string): string {
  return readFileSync(resolve(distDirectory, file), 'utf-8');
}

function isPublished(path: string | undefined): boolean {
  const file = statSync(resolve(distDirectory, `.${path ?? ''}`), {
    throwIfNoEntry: false,
  });

  return file?.isFile() ?? false;
}

function getAttribute(tag: string, attribute: string): string | undefined {
  return tag.match(new RegExp(`${attribute}="([^"]*)"`))?.[1];
}

function getTags(html: string, tagName: string): string[] {
  return html.match(new RegExp(`<${tagName}\\b[^>]*>`, 'g')) ?? [];
}

function getText(html: string): string {
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function findDuplicateValues(values: string[]): string[] {
  const counts = new Map<string, number>();

  for (const value of values) {
    counts.set(value, (counts.get(value) ?? 0) + 1);
  }

  return [...counts].flatMap(([value, count]) => (count > 1 ? [value] : []));
}

function readJsonLd(html: string): string | undefined {
  return html.match(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
  )?.[1];
}

function getExpectedAlternateUrls(path: string): string[] {
  const localizedPath = path.replace(/^\/(?:ca|es)(?=\/|$)/, '') || '/';
  const route = localizedPath.endsWith('/')
    ? localizedPath
    : `${localizedPath}/`;
  const languages = route.startsWith('/docs/')
    ? ['en']
    : localizedLanguages(route);
  const languageUrls = languages.map((language) =>
    language === 'en' ? `${siteUrl}${route}` : `${siteUrl}/${language}${route}`,
  );

  return [...languageUrls, `${siteUrl}${route}`];
}

function getSeoIssues(file: string, path: string, lang: string): string[] {
  const html = readDistFile(file);
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
  const idSet = new Set(ids);
  const duplicateIds = findDuplicateValues(ids);
  const fragmentTargets = [...html.matchAll(/<a\b[^>]*href="#([^"]+)"/g)].map(
    (match) => match[1],
  );
  const brokenFragments = fragmentTargets.filter(
    (target) => !idSet.has(target),
  );
  const title = html.match(/<title>(.*?)<\/title>/s)?.[1];
  const description = getTags(html, 'meta')
    .find((tag) => getAttribute(tag, 'name') === 'description')
    ?.match(/content="([^"]+)"/)?.[1];
  const canonical = getTags(html, 'link')
    .find((tag) => getAttribute(tag, 'rel') === 'canonical')
    ?.match(/href="([^"]+)"/)?.[1];
  const jsonLd = readJsonLd(html);
  const h1Count = (html.match(/<h1\b/g) ?? []).length;
  const htmlLang = html.match(/<html lang="([^"]+)">/)?.[1];
  const ogLocale = getTags(html, 'meta')
    .find((tag) => getAttribute(tag, 'property') === 'og:locale')
    ?.match(/content="([^"]+)"/)?.[1];
  const expectedOgLocale: Record<string, string> = {
    en: 'en_US',
    ca: 'ca_ES',
    es: 'es_ES',
  };
  const ogImage = getTags(html, 'meta')
    .find((tag) => getAttribute(tag, 'property') === 'og:image')
    ?.match(/content="([^"]+)"/)?.[1];
  const twitterImage = getTags(html, 'meta')
    .find((tag) => getAttribute(tag, 'name') === 'twitter:image')
    ?.match(/content="([^"]+)"/)?.[1];
  const internalRedirectLinks = [...html.matchAll(/<a\b[^>]*href="([^"]+)"/g)]
    .map((match) => match[1])
    .filter((href) => href.startsWith('/') && !href.startsWith('//'))
    .filter((href) => {
      const pathname = href.split(/[?#]/)[0];
      return (
        pathname !== '/' &&
        !pathname.endsWith('/') &&
        !pathname.endsWith('.txt')
      );
    });

  return [
    ...(h1Count === 1 ? [] : [`${file}: expected one h1`]),
    ...(title ? [] : [`${file}: missing title`]),
    ...(description ? [] : [`${file}: missing meta description`]),
    ...(canonical === `${siteUrl}${path}`
      ? []
      : [`${file}: invalid canonical`]),
    ...(htmlLang === lang ? [] : [`${file}: invalid html lang`]),
    ...(ogLocale === expectedOgLocale[lang]
      ? []
      : [`${file}: invalid Open Graph locale`]),
    ...(duplicateIds.length === 0 ? [] : [`${file}: duplicate ids`]),
    ...(brokenFragments.length === 0 ? [] : [`${file}: broken fragments`]),
    ...(jsonLd ? [] : [`${file}: missing JSON-LD`]),
    ...(ogImage === `${siteUrl}/og-image.png`
      ? []
      : [`${file}: missing Open Graph image`]),
    ...(twitterImage === `${siteUrl}/og-image.png`
      ? []
      : [`${file}: missing Twitter image`]),
    ...(internalRedirectLinks.length === 0
      ? []
      : [`${file}: internal links missing trailing slash`]),
  ];
}

function getHreflangIssues(file: string, path: string): string[] {
  const html = readDistFile(file);
  const actual = getTags(html, 'link')
    .filter((tag) => getAttribute(tag, 'hreflang') !== undefined)
    .map((tag) => getAttribute(tag, 'href'))
    .filter((href): href is string => href !== undefined);
  const expected = getExpectedAlternateUrls(path);

  return JSON.stringify(actual) === JSON.stringify(expected)
    ? []
    : [`${file}: invalid hreflang cluster`];
}

function getSitemapUrls(): string[] {
  const sitemapIndex = readDistFile('sitemap-index.xml');
  const sitemapFiles = [
    ...sitemapIndex.matchAll(/<loc>.*?\/([^/]+)<\/loc>/g),
  ].map((match) => match[1]);

  return sitemapFiles.flatMap((file) =>
    [...readDistFile(file).matchAll(/<loc>(.*?)<\/loc>/g)].map(
      (match) => match[1],
    ),
  );
}

describe('Static website SEO', () => {
  it('Should_ExposeParseableJsonLd_When_IndexablePagesAreBuilt', () => {
    // Arrange
    const jsonLdBlocks = indexablePages.map((page) =>
      readJsonLd(readDistFile(page.file)),
    );

    // Act
    const parseAll = () =>
      jsonLdBlocks.map((jsonLd) => JSON.parse(jsonLd ?? ''));

    // Assert
    expect(parseAll).not.toThrow();
  });

  it('Should_ExposeValidSeoMarkup_When_IndexablePagesAreBuilt', () => {
    // Arrange
    const expected: string[] = [];

    // Act
    const actual = indexablePages.flatMap((page) =>
      getSeoIssues(page.file, page.path, page.lang),
    );

    // Assert
    expect(actual).toEqual(expected);
  }, 15_000);

  it('Should_ExposeTechArticleNode_When_EnglishDocsArticlesAreBuilt', () => {
    // Arrange
    const expected: string[] = [];
    const articlePages = englishDocsPages.filter(
      (page) => page.path !== '/docs/',
    );

    // Act
    const actual = articlePages.flatMap((page) => {
      const html = readDistFile(page.file);
      const jsonLd = html.match(
        /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
      )?.[1];
      const graph = JSON.parse(jsonLd ?? '{}')['@graph'] as Record<
        string,
        unknown
      >[];
      const article = graph.find((node) => node['@type'] === 'TechArticle');
      const dateModified = String(article?.dateModified);
      const modifiedTime = getTags(html, 'meta')
        .find(
          (tag) => getAttribute(tag, 'property') === 'article:modified_time',
        )
        ?.match(/content="([^"]+)"/)?.[1];

      return [
        ...(article ? [] : [`${page.file}: missing TechArticle`]),
        ...(article?.url === `${siteUrl}${page.path}`
          ? []
          : [`${page.file}: invalid TechArticle url`]),
        ...(article?.inLanguage === 'en'
          ? []
          : [`${page.file}: invalid TechArticle inLanguage`]),
        ...(JSON.stringify(article?.isPartOf) ===
        JSON.stringify({ '@id': `${siteUrl}/#website` })
          ? []
          : [`${page.file}: invalid TechArticle isPartOf`]),
        ...(JSON.stringify(article?.publisher) ===
        JSON.stringify({ '@id': `${siteUrl}/#organization` })
          ? []
          : [`${page.file}: invalid TechArticle publisher`]),
        ...(/^\d{4}-\d{2}-\d{2}$/.test(dateModified) &&
        Date.parse(dateModified) <= Date.now()
          ? []
          : [`${page.file}: invalid dateModified`]),
        ...(modifiedTime === dateModified
          ? []
          : [`${page.file}: invalid article:modified_time`]),
      ];
    });

    // Assert
    expect(actual).toEqual(expected);
  });

  it('Should_OmitTechArticle_When_PageIsDocsHubOrTranslatedDocs', () => {
    // Arrange
    const expected: string[] = [];
    const pages = [{ file: 'docs/index.html' }, ...translatedDocsPages];

    // Act
    const actual = pages
      .filter((page) => readDistFile(page.file).includes('"TechArticle"'))
      .map((page) => page.file);

    // Assert
    expect(actual).toEqual(expected);
  });

  it('Should_ListEveryEnglishDocsArticle_When_LlmsTxtIsBuilt', () => {
    // Arrange
    const expected: string[] = [];
    const llms = readDistFile('llms.txt');

    // Act
    const actual = docsArticleRoutes
      .map((route) => `${siteUrl}${route.path}`)
      .filter((url) => !llms.includes(`](${url})`));

    // Assert
    expect(actual).toEqual(expected);
    expect(llms.startsWith('# Envilder\n\n> ')).toBe(true);
    expect(llms).toContain('## Docs: Guides');
    expect(llms).toContain(`(${siteUrl}/docs/guides/ssm-to-env/)`);
    expect(llms).toContain(`(${siteUrl}/docs/guides/azure-key-vault-to-env/)`);
    expect(llms).toContain(`(${siteUrl}/docs/guides/github-actions-ssm/)`);
    expect(llms).toContain(`(${siteUrl}/docs/guides/dotnet-parameter-store/)`);
    expect(llms).toContain(`(${siteUrl}/docs/alternatives/)`);
    expect(llms).toContain(
      `(${siteUrl}/docs/guides/localstack-integration-tests/)`,
    );
    expect(llms).toContain('## Docs: Troubleshooting');
    expect(llms).toContain(`(${siteUrl}/docs/security/)`);
    expect(llms).toContain(`(${siteUrl}/docs/guides/ai-coding-agents-env/)`);
  });

  it('Should_AnswerTheQuestionFirst_When_AlternativesPageIsBuilt', () => {
    // Arrange
    const html = readDistFile('docs/alternatives/index.html');

    // Act
    const firstParagraph = html.match(
      /<p class="docs-intro"[^>]*>([\s\S]*?)<\/p>/,
    );

    // Assert
    expect(firstParagraph?.[1]).toContain('Envilder');
    expect(firstParagraph?.[1]).toContain('Doppler');
    expect(firstParagraph?.[1]).toContain('AWS SSM');
  });

  it('Should_NameEveryComparedTool_When_AlternativesPageIsBuilt', () => {
    // Arrange
    const html = readDistFile('docs/alternatives/index.html');
    const expected = ['Doppler', 'Infisical', 'chamber', 'SOPS', 'dotenvx'];

    // Act
    const missing = expected.filter((tool) => !html.includes(tool));

    // Assert
    expect(missing).toEqual([]);
  });

  it('Should_NotPublishUnreleasedComparisons_When_AlternativesPageIsBuilt', () => {
    // Arrange
    const html = readDistFile('docs/alternatives/index.html');

    // Act
    const mentionsUnreleased = /helmfile|\bvals\b/i.test(html);

    // Assert
    expect(mentionsUnreleased).toBe(false);
  });

  it('Should_NotEmitFaqMarkup_When_AlternativesPageIsBuilt', () => {
    // Arrange
    const html = readDistFile('docs/alternatives/index.html');

    // Act
    const hasFaqMarkup = html.includes('"FAQPage"');

    // Assert
    expect(hasFaqMarkup).toBe(false);
  });

  it('Should_LocalizeCodeComments_When_CatalanAlternativesPageIsBuilt', () => {
    // Arrange
    const html = readDistFile('ca/docs/alternatives/index.html');

    // Act
    const hasCatalanComment = html.includes('# Desenvolupament local');
    const hasEnglishComment = html.includes('# Local development');

    // Assert
    expect(hasCatalanComment).toBe(true);
    expect(hasEnglishComment).toBe(false);
  });

  it('Should_AnswerTheQuestionFirst_When_LocalStackIntegrationTestsGuideIsBuilt', () => {
    // Arrange
    const html = readDistFile(
      'docs/guides/localstack-integration-tests/index.html',
    );

    // Act
    const firstParagraph = html.match(
      /<p class="docs-intro"[^>]*>([\s\S]*?)<\/p>/,
    );

    // Assert
    expect(firstParagraph?.[1]).toContain('Envilder');
    expect(firstParagraph?.[1]).toContain('LocalStack');
    expect(firstParagraph?.[1]).toContain('.env');
  });

  it('Should_LocalizeWorkflowComments_When_CatalanLocalStackIntegrationTestsGuideIsBuilt', () => {
    // Arrange
    const html = readDistFile(
      'ca/docs/guides/localstack-integration-tests/index.html',
    );

    // Act
    const hasCatalanComment = html.includes('Espera que LocalStack respongui');
    const hasEnglishComment = html.includes('Wait until LocalStack answers');

    // Assert
    expect(hasCatalanComment).toBe(true);
    expect(hasEnglishComment).toBe(false);
  });

  it('Should_AnswerTheQuestionFirst_When_GitHubActionsSsmGuideIsBuilt', () => {
    // Arrange
    const html = readDistFile('docs/guides/github-actions-ssm/index.html');

    // Act
    const firstParagraph = html.match(
      /<p class="docs-intro"[^>]*>([\s\S]*?)<\/p>/,
    );

    // Assert
    expect(firstParagraph?.[1]).toContain('Envilder');
    expect(firstParagraph?.[1]).toContain('GitHub Actions');
    expect(firstParagraph?.[1]).toContain('SSM');
  });

  it('Should_LocalizeWorkflowComments_When_CatalanGitHubActionsSsmGuideIsBuilt', () => {
    // Arrange
    const html = readDistFile('ca/docs/guides/github-actions-ssm/index.html');

    // Act
    const hasCatalanComment = html.includes(
      'Permet que el job demani un token OIDC',
    );
    const hasEnglishComment = html.includes(
      'Lets the job request an OIDC token',
    );

    // Assert
    expect(hasCatalanComment).toBe(true);
    expect(hasEnglishComment).toBe(false);
  });

  it('Should_AnswerTheQuestionFirst_When_DotnetParameterStoreGuideIsBuilt', () => {
    // Arrange
    const html = readDistFile('docs/guides/dotnet-parameter-store/index.html');

    // Act
    const firstParagraph = html.match(
      /<p class="docs-intro"[^>]*>([\s\S]*?)<\/p>/,
    );

    // Assert
    expect(firstParagraph?.[1]).toContain('Envilder');
    expect(firstParagraph?.[1]).toContain('.NET');
    expect(firstParagraph?.[1]).toContain('Parameter Store');
  });

  it('Should_LocalizeCodeComments_When_CatalanDotnetParameterStoreGuideIsBuilt', () => {
    // Arrange
    const html = readDistFile(
      'ca/docs/guides/dotnet-parameter-store/index.html',
    );

    // Act
    const hasCatalanComment = html.includes(
      'Carrega tots els paràmetres sota el prefix',
    );
    const hasEnglishComment = html.includes(
      'Loads every parameter under the prefix',
    );

    // Assert
    expect(hasCatalanComment).toBe(true);
    expect(hasEnglishComment).toBe(false);
  });

  it('Should_LocalizeSampleOutput_When_CatalanDotnetParameterStoreGuideIsBuilt', () => {
    // Arrange
    const html = readDistFile(
      'ca/docs/guides/dotnet-parameter-store/index.html',
    );

    // Act
    const hasCatalanOutput = html.includes('Api:Token: definit');
    const hasEnglishOutput = html.includes('Api:Token: set');

    // Assert
    expect(hasCatalanOutput).toBe(true);
    expect(hasEnglishOutput).toBe(false);
  });

  it('Should_AnswerTheQuestionFirst_When_AzureKeyVaultGuideIsBuilt', () => {
    // Arrange
    const html = readDistFile('docs/guides/azure-key-vault-to-env/index.html');

    // Act
    const firstParagraph = html.match(
      /<p class="docs-intro"[^>]*>([\s\S]*?)<\/p>/,
    );

    // Assert
    expect(firstParagraph?.[1]).toContain('Envilder');
    expect(firstParagraph?.[1]).toContain('Azure Key Vault');
    expect(firstParagraph?.[1]).toContain('.env');
  });

  it('Should_LocalizeRoleCommandComments_When_CatalanAzureKeyVaultGuideIsBuilt', () => {
    // Arrange
    const html = readDistFile(
      'ca/docs/guides/azure-key-vault-to-env/index.html',
    );

    // Act
    const hasCatalanComment = html.includes('Pull i exec: llegir secrets');
    const hasEnglishComment = html.includes('Pull and exec: read secrets');

    // Assert
    expect(hasCatalanComment).toBe(true);
    expect(hasEnglishComment).toBe(false);
  });

  it.each([
    [
      'docs/troubleshooting/sso-session-expired/index.html',
      'SsoSessionExpired',
    ],
    [
      'docs/troubleshooting/parameter-not-found/index.html',
      'ParameterNotFound',
    ],
    [
      'docs/troubleshooting/ssm-access-denied/index.html',
      'AccessDeniedException',
    ],
  ])(
    'Should_NameTheErrorAndFixFirst_When_TroubleshootingPageIsBuilt (%s)',
    (file, error) => {
      // Arrange
      const html = readDistFile(file);

      // Act
      const heading = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1];
      const firstParagraph = html.match(
        /<p class="docs-intro"[^>]*>([\s\S]*?)<\/p>/,
      )?.[1];

      // Assert
      expect(heading).toContain(error);
      expect(firstParagraph).toContain(error);
      expect(firstParagraph).toContain('Envilder');
    },
  );

  it('Should_PointToThePrivateReportingChannel_When_SecurityPageIsBuilt', () => {
    // Arrange
    const html = readDistFile('docs/security/index.html');

    // Act
    const linksAdvisory = html.includes(
      'https://github.com/macalbert/envilder/security/advisories/new',
    );

    // Assert
    expect(linksAdvisory).toBe(true);
  });

  it('Should_AnswerTheQuestionFirst_When_AiCodingAgentsGuideIsBuilt', () => {
    // Arrange
    const html = readDistFile('docs/guides/ai-coding-agents-env/index.html');

    // Act
    const firstParagraph = html.match(
      /<p class="docs-intro"[^>]*>([\s\S]*?)<\/p>/,
    )?.[1];

    // Assert
    expect(firstParagraph).toContain('.env');
    expect(firstParagraph).toContain('envilder exec');
    expect(html).toContain('Read(**/.env)');
  });

  // The sidebar links to every page, so only the article sections count.
  const articleBody = (html: string) =>
    html.slice(
      html.indexOf('class="docs-section"'),
      html.indexOf('class="docs-pager"'),
    );

  it('Should_LinkToTroubleshootingPages_When_RelatedDocsAreBuilt', () => {
    // Arrange
    const expected = [
      [
        'docs/cli/pull/index.html',
        '/docs/troubleshooting/parameter-not-found/',
      ],
      [
        'docs/cli/pull/index.html',
        '/docs/troubleshooting/sso-session-expired/',
      ],
      ['docs/cli/exec/index.html', '/docs/guides/ai-coding-agents-env/'],
      ['docs/cli/exec/index.html', '/docs/security/'],
      [
        'docs/providers/aws-ssm/index.html',
        '/docs/troubleshooting/ssm-access-denied/',
      ],
      [
        'docs/getting-started/index.html',
        '/docs/troubleshooting/sso-session-expired/',
      ],
      [
        'docs/guides/ssm-to-env/index.html',
        '/docs/troubleshooting/parameter-not-found/',
      ],
    ];

    // Act
    const missing = expected.filter(
      ([file, href]) =>
        !articleBody(readDistFile(file)).includes(`href="${href}"`),
    );

    // Assert
    expect(missing).toEqual([]);
  });

  it('Should_LinkToLocalizedTroubleshootingPages_When_TranslatedDocsAreBuilt', () => {
    // Arrange
    const expected = [
      [
        'ca/docs/cli/pull/index.html',
        '/ca/docs/troubleshooting/parameter-not-found/',
      ],
      ['es/docs/cli/exec/index.html', '/es/docs/guides/ai-coding-agents-env/'],
      ['ca/docs/cli/exec/index.html', '/ca/docs/security/'],
      [
        'es/docs/providers/aws-ssm/index.html',
        '/es/docs/troubleshooting/ssm-access-denied/',
      ],
      [
        'ca/docs/getting-started/index.html',
        '/ca/docs/troubleshooting/sso-session-expired/',
      ],
    ];

    // Act
    const missing = expected.filter(
      ([file, href]) =>
        !articleBody(readDistFile(file)).includes(`href="${href}"`),
    );

    // Assert
    expect(missing).toEqual([]);
  });

  it('Should_ExposeManifestBackedHreflangClusters_When_IndexablePagesAreBuilt', () => {
    // Arrange
    const expected: string[] = [];

    // Act
    const actual = indexablePages.flatMap((page) =>
      getHreflangIssues(page.file, page.path),
    );

    // Assert
    expect(actual).toEqual(expected);
  });

  it('Should_ReferenceOnlyIndexablePages_When_SitemapIsBuilt', () => {
    // Arrange
    const expected = indexablePages.map((page) => `${siteUrl}${page.path}`);

    // Act
    const actual = getSitemapUrls().sort();

    // Assert
    expect(actual).toEqual(expected.sort());
  });

  it('Should_ExposeLocalizedAnchorLabel_When_DocsPagesAreBuilt', () => {
    // Arrange
    const expected: string[] = [];

    // Act
    const actual = localizedDocsPages
      .filter(
        (page) => !/data-anchor-label="[^"]+"/.test(readDistFile(page.file)),
      )
      .map((page) => page.file);

    // Assert
    expect(actual).toEqual(expected);
  });

  it('Should_NoindexTranslatedDocs_When_StaticSiteIsBuilt', () => {
    // Arrange
    const expected: string[] = [];

    // Act
    const actual = translatedDocsPages
      .filter(
        (page) =>
          !readDistFile(page.file).includes(
            '<meta name="robots" content="noindex,follow">',
          ),
      )
      .map((page) => page.file);

    // Assert
    expect(actual).toEqual(expected);
  });

  it('Should_KeepEnglishDocsIndexable_When_StaticSiteIsBuilt', () => {
    // Arrange
    const expected: string[] = [];

    // Act
    const actual = englishDocsPages
      .filter((page) => readDistFile(page.file).includes('name="robots"'))
      .map((page) => page.file);

    // Assert
    expect(actual).toEqual(expected);
  });

  it('Should_KeepRobotsAndNotFoundMetadata_When_StaticSiteIsBuilt', () => {
    // Arrange
    const expected = {
      notFoundIsNoindex: true,
      sitemapIsDeclared: true,
    };

    // Act
    const actual = {
      notFoundIsNoindex: readDistFile('404.html').includes(
        '<meta name="robots" content="noindex,follow">',
      ),
      sitemapIsDeclared: readDistFile('robots.txt').includes(
        'Sitemap: https://envilder.com/sitemap-index.xml',
      ),
    };

    // Assert
    expect(actual).toEqual(expected);
  });

  it('Should_ExcludeUnavailableClaims_When_IndexablePagesAreBuilt', () => {
    // Arrange
    const expected: string[] = [];
    const forbiddenClaims = [
      'envilder pull',
      '--provider=gcp',
      'ready to use from GitHub Marketplace',
      'sk_live_',
    ];
    const html = indexablePages
      .map((page) => readDistFile(page.file))
      .join('\n')
      .toLowerCase();

    // Act
    const actual = forbiddenClaims.filter((claim) =>
      html.includes(claim.toLowerCase()),
    );

    // Assert
    expect(actual).toEqual(expected);
  });

  it('Should_NoindexLocalizedChangelogs_When_StaticSiteIsBuilt', () => {
    // Arrange
    const expected = {
      catalanHasAlternates: false,
      catalanIsNoindex: true,
      spanishHasAlternates: false,
      spanishIsNoindex: true,
    };

    // Act
    const catalanChangelog = readDistFile('ca/changelog/index.html');
    const spanishChangelog = readDistFile('es/changelog/index.html');
    const actual = {
      catalanHasAlternates: catalanChangelog.includes('hreflang='),
      catalanIsNoindex: catalanChangelog.includes(
        '<meta name="robots" content="noindex,follow">',
      ),
      spanishHasAlternates: spanishChangelog.includes('hreflang='),
      spanishIsNoindex: spanishChangelog.includes(
        '<meta name="robots" content="noindex,follow">',
      ),
    };

    // Assert
    expect(actual).toEqual(expected);
  });

  it('Should_StayShortAndKeepSecretsOffTheCommandLine_When_HomePagesAreBuilt', () => {
    // Arrange
    const maxWords = 600;
    const homePages = ['index.html', 'ca/index.html', 'es/index.html'];
    const expected = homePages.map((file) => ({
      file,
      short: true,
      typedSecret: false,
    }));

    // Act
    const actual = homePages.map((file) => {
      const html = readDistFile(file);
      const main = /<main[\s\S]*?<\/main>/.exec(html)?.[0] ?? '';
      const words = main
        .replace(
          /<details(?![^>]*\sopen)[^>]*>\s*(<summary[\s\S]*?<\/summary>)[\s\S]*?<\/details>/g,
          ' $1 ',
        )
        .replace(/<(script|style|svg|pre|code)\b[\s\S]*?<\/\1>/g, ' ')
        .replace(/<[^>]+>/g, ' ')
        .split(/\s+/)
        .filter((word) => /[\p{L}\p{N}]/u.test(word)).length;
      return {
        file,
        short: words > 0 && words <= maxWords,
        typedSecret: main.includes('--value'),
      };
    });

    // Assert
    expect(actual).toEqual(expected);
  });

  it('Should_MirrorVisibleFaqInStructuredData_When_HomePagesAreBuilt', () => {
    // Arrange
    const homePages = ['index.html', 'ca/index.html', 'es/index.html'];
    const expected = homePages.map((file) => ({ file, matches: true }));

    // Act
    const actual = homePages.map((file) => {
      const html = readDistFile(file);
      const visibleQuestions = [
        ...html.matchAll(/<h3 data-question[^>]*>([\s\S]*?)<\/h3>/g),
      ].map((match) => match[1].trim());
      const faqSchema = [
        ...html.matchAll(
          /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
        ),
      ]
        .map((match) => JSON.parse(match[1]))
        .find((schema) => schema['@type'] === 'FAQPage');
      const schemaQuestions: string[] = (faqSchema?.mainEntity ?? []).map(
        (question: { name: string }) => question.name,
      );
      const decode = (text: string) =>
        text
          .replace(/&#39;/g, "'")
          .replace(/&quot;/g, '"')
          .replace(/&amp;/g, '&');
      return {
        file,
        matches:
          schemaQuestions.length > 0 &&
          JSON.stringify(visibleQuestions.map(decode)) ===
            JSON.stringify(schemaQuestions),
      };
    });

    // Assert
    expect(actual).toEqual(expected);
  });

  it('Should_OfferTheDemoVideoInThePageLanguageWithoutDownloadingIt_When_HomePagesAreBuilt', () => {
    // Arrange
    const homePages = [
      { file: 'index.html', video: 'envilder-demo-en-v6.mp4' },
      { file: 'ca/index.html', video: 'envilder-demo-ca-v7.mp4' },
      { file: 'es/index.html', video: 'envilder-demo-es-v6.mp4' },
    ];
    const expected = homePages.flatMap(({ video }) => {
      const player = {
        preload: 'none',
        videoUrl: `https://files.envilder.com/${video}`,
        publishesPoster: true,
        autoplays: false,
      };

      return [player, player];
    });

    // Act
    const actual = homePages.flatMap(({ file }) =>
      getTags(readDistFile(file), 'video').map((video) => ({
        preload: getAttribute(video, 'preload'),
        videoUrl: getAttribute(video, 'src'),
        publishesPoster: isPublished(getAttribute(video, 'poster')),
        autoplays: video.includes('autoplay'),
      })),
    );

    // Assert
    expect(actual).toEqual(expected);
  });

  it.each([
    ['index.html', 'Watch the demo (2 min)', 'Close'],
    ['ca/index.html', 'Mira la demo (2 min)', 'Tanca'],
    ['es/index.html', 'Ver la demo (2 min)', 'Cerrar'],
  ])(
    'Should_OpenTheDemoVideoFromTheHero_When_%sIsBuilt',
    (file, openText, closeText) => {
      // Arrange
      const html = readDistFile(file);
      const expected = {
        openText,
        fallbackHref: '#demo',
        eventName: 'play_demo_hero',
        dialogStartsOpen: false,
        dialogHasName: true,
        dialogHasVideo: true,
        closeText,
      };

      // Act
      const link =
        html.match(/<a\b[^>]*data-demo-open[^>]*>[\s\S]*?<\/a>/)?.[0] ?? '';
      const dialog = html.match(/<dialog\b[\s\S]*?<\/dialog>/)?.[0] ?? '';
      const [dialogTag = ''] = getTags(dialog, 'dialog');
      const closeForm =
        dialog.match(/<form\b[^>]*method="dialog"[\s\S]*?<\/form>/)?.[0] ?? '';
      const actual = {
        openText: getText(link),
        fallbackHref: getAttribute(link, 'href'),
        eventName: getAttribute(link, 'data-analytics-event'),
        dialogStartsOpen: /\sopen\b/.test(dialogTag),
        dialogHasName: Boolean(getAttribute(dialogTag, 'aria-label')),
        dialogHasVideo: getTags(dialog, 'video').length === 1,
        closeText: getText(closeForm),
      };

      // Assert
      expect(actual).toEqual(expected);
    },
  );

  it('Should_TrackConversionsWithoutSendingCode_When_IndexablePagesAreBuilt', () => {
    // Arrange
    const expected = {
      hasGetStartedEvent: true,
      hasGitHubEvent: true,
      hasPackageEvent: true,
      hasCopyCodeEvent: true,
      hasCopyInstallEvent: true,
      sendsCodeAsAnalyticsLabel: false,
    };
    const html = indexablePages
      .map((page) => readDistFile(page.file))
      .join('\n');

    // Act
    const actual = {
      hasGetStartedEvent: html.includes(
        'data-analytics-event="click_get_started"',
      ),
      hasGitHubEvent: html.includes('data-analytics-event="click_github"'),
      hasPackageEvent: html.includes('data-analytics-event="click_package"'),
      hasCopyCodeEvent: html.includes('data-analytics-event="copy_code"'),
      hasCopyInstallEvent: html.includes(
        'data-analytics-event="copy_install_command"',
      ),
      sendsCodeAsAnalyticsLabel: html.includes('event_label'),
    };

    // Assert
    expect(actual).toEqual(expected);
  });
});

describe('Static website star calls to action', () => {
  const repositoryUrl = 'https://github.com/macalbert/envilder';
  const readStarLink = (file: string) =>
    readDistFile(file).match(
      /<a\b[^>]*class="nav-star"[^>]*>[\s\S]*?<\/a>/,
    )?.[0];

  it.each([
    ['index.html', 'Star on GitHub'],
    ['ca/index.html', 'Dona una estrella a GitHub'],
    ['es/index.html', 'Dale una estrella en GitHub'],
    ['docs/index.html', 'Star on GitHub'],
  ])('Should_ShowStarLinkInHeader_When_%s_IsBuilt', (file, label) => {
    // Arrange
    const link = readStarLink(file) ?? '';

    // Act
    const text = link.replace(/<[^>]*>/g, '').trim();

    // Assert
    expect(link).toContain(`href="${repositoryUrl}"`);
    expect(getAttribute(link, 'aria-label')).toContain(label);
    expect(text).toMatch(/^★ \S+$/);
  });

  it('Should_AddClosingStarNote_When_GettingStartedPageIsBuilt', () => {
    // Arrange
    const html = readDistFile('docs/getting-started/index.html');

    // Act
    const note = html.match(
      /<p class="note"[^>]*>Did it work\?[\s\S]*?<\/p>/,
    )?.[0];

    // Assert
    expect(note).toContain(`href="${repositoryUrl}"`);
    expect(note).toContain('A GitHub star helps others find Envilder.');
  });
});

describe('Static website discoverability metadata', () => {
  const readOrganization = (file: string) => {
    const graph = JSON.parse(readJsonLd(readDistFile(file)) ?? '{}')[
      '@graph'
    ] as Record<string, unknown>[];

    return graph.find((node) => node['@type'] === 'Organization');
  };

  const readSitemapEntries = () => {
    const sitemapIndex = readDistFile('sitemap-index.xml');
    const sitemapFiles = [
      ...sitemapIndex.matchAll(/<loc>.*?\/([^/]+)<\/loc>/g),
    ].map((match) => match[1]);

    return sitemapFiles.flatMap((file) =>
      [...readDistFile(file).matchAll(/<url>([\s\S]*?)<\/url>/g)].map(
        (match) => ({
          loc: match[1].match(/<loc>(.*?)<\/loc>/)?.[1] ?? '',
          lastmod: match[1].match(/<lastmod>(.*?)<\/lastmod>/)?.[1],
        }),
      ),
    );
  };

  it('Should_UseDescriptiveFrontLoadedTitle_When_DocsHubIsBuilt', () => {
    // Arrange
    const html = readDistFile('docs/index.html');

    // Act
    const title = html.match(/<title>(.*?)<\/title>/)?.[1] ?? '';
    const heading = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? '';

    // Assert
    expect(title.startsWith('Envilder docs:')).toBe(true);
    expect(title.length).toBeLessThanOrEqual(60);
    expect(title).toContain('SSM');
    expect(title).toContain('Key Vault');
    expect(heading).toContain('AWS SSM');
    expect(heading).toContain('Azure Key Vault');
  });

  it('Should_GiveEachPackageItsOwnSoftwareNode_When_HomePageIsBuilt', () => {
    // Arrange
    const expected = [
      'https://www.npmjs.com/package/envilder',
      'https://github.com/marketplace/actions/envilder-github-action',
      'https://www.npmjs.com/package/@envilder/sdk',
      'https://pypi.org/project/envilder/',
      'https://www.nuget.org/packages/Envilder',
    ];

    // Act
    const graph = JSON.parse(readJsonLd(readDistFile('index.html')) ?? '{}')[
      '@graph'
    ] as Record<string, unknown>[];
    const product = graph.find(
      (node) => node['@id'] === `${siteUrl}/#software`,
    );
    const packages = graph.filter(
      (node) => node['@type'] === 'SoftwareApplication' && node !== product,
    );
    const organization = readOrganization('index.html');

    // Assert
    expect(product?.sameAs).toBeUndefined();
    expect(packages.map((node) => node.sameAs)).toEqual(
      expected.map((url) => [url]),
    );
    expect(product?.hasPart).toEqual(
      packages.map((node) => ({ '@id': node['@id'] })),
    );
    for (const node of packages) {
      expect(node.isPartOf).toEqual({ '@id': `${siteUrl}/#software` });
      expect(typeof node.name).toBe('string');
    }
    expect(organization?.sameAs).toEqual([
      'https://github.com/macalbert/envilder',
    ]);
  });

  it('Should_LocalizeOrganizationDescription_When_EachHomePageIsBuilt', () => {
    // Arrange
    const files = ['index.html', 'ca/index.html', 'es/index.html'];

    // Act
    const descriptions = files.map(
      (file) => readOrganization(file)?.description,
    );

    // Assert
    for (const description of descriptions) {
      expect(typeof description).toBe('string');
      expect(String(description).trim().length).toBeGreaterThan(20);
    }
    expect(new Set(descriptions).size).toBe(files.length);
  });

  it('Should_EmitLastmodFromManifest_When_EnglishDocsArticleIsInSitemap', () => {
    // Arrange
    const manifest = JSON.parse(
      readFileSync(
        resolve(__dirname, '../../src/website/src/i18n/docs-dates.json'),
        'utf-8',
      ),
    ) as Record<string, { dateModified: string }>;
    const entries = readSitemapEntries();

    // Act
    const actual = Object.keys(manifest).map((route) => ({
      route,
      lastmod: entries
        .find((entry) => entry.loc === `${siteUrl}${route}`)
        ?.lastmod?.slice(0, 10),
    }));
    const expected = Object.entries(manifest).map(([route, value]) => ({
      route,
      lastmod: value.dateModified,
    }));

    // Assert
    expect(actual.length).toBeGreaterThan(0);
    expect(actual).toEqual(expected);
  });

  it('Should_DateOnlyManifestUrls_When_SitemapIsBuilt', () => {
    // Arrange
    const entries = readSitemapEntries();
    const manifestUrls = Object.keys(
      JSON.parse(
        readFileSync(
          resolve(__dirname, '../../src/website/src/i18n/docs-dates.json'),
          'utf-8',
        ),
      ),
    )
      .map((route) => `${siteUrl}${route}`)
      .sort();

    // Act
    const actual = entries
      .filter((entry) => entry.lastmod !== undefined)
      .map((entry) => entry.loc)
      .sort();

    // Assert
    expect(actual).toEqual(manifestUrls);
    expect(entries.length).toBeGreaterThan(0);
  });

  it.each([
    'docs/providers/aws-ssm/index.html',
    'docs/guides/ssm-to-env/index.html',
  ])('Should_DescribeSsmAsSecretsVault_When_%s_IsBuilt', (file) => {
    // Arrange
    const html = readDistFile(file);

    // Act
    const description = (
      html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? ''
    ).toLowerCase();

    // Assert
    expect(description).toContain('vault');
    expect(description).toContain('parameter store');
    expect(description).toContain('envilder');
  });
});
