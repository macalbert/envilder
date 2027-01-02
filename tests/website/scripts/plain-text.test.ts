import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { articleToMarkdown } from '../../../src/website/scripts/plain-text.mjs';
import { docsArticleRoutes } from '../../../src/website/src/i18n/docs-routes';

const siteUrl = 'https://envilder.com';
const distDirectory = resolve(__dirname, '../../../src/website/dist');
const readDistFile = (file: string) =>
  readFileSync(resolve(distDirectory, file), 'utf-8');
const plainTextFile = (path: string) => `${path.slice(1, -1)}.txt`;

function convert(body: string): string {
  const html = `<nav>skip</nav><header class="docs-header"><h1><span class="accent">Title</span></h1></header>${body}<nav class="docs-pager"></nav>`;
  return articleToMarkdown(html, `${siteUrl}/docs/page/`);
}

describe('articleToMarkdown', () => {
  it('Should_StartWithTitleAndSource_When_PageIsConverted', () => {
    // Act
    const actual = convert('<p>Hello</p>');

    // Assert
    expect(actual).toBe(`# Title\n\nSource: ${siteUrl}/docs/page/\n\nHello\n`);
  });

  it.each([
    ['<h2>Two</h2>', '## Two'],
    ['<p>Use <code>npx</code> <strong>now</strong></p>', 'Use `npx` **now**'],
    ['<p><a href="/docs/x/">X</a></p>', `[X](${siteUrl}/docs/x/)`],
    ['<p>1 &lt; 2 &amp;amp; 3</p>', '1 < 2 &amp; 3'],
    ['<ul><li>a</li><li>b</li></ul>', '- a\n- b'],
    ['<ol class="docs-list"><li>a</li><li>b</li></ol>', '1. a\n2. b'],
    [
      '<table><thead><tr><th>A</th><th>B</th></tr></thead><tbody><tr><td>x|y</td><td>z</td></tr></tbody></table>',
      '| A | B |\n| --- | --- |\n| x\\|y | z |',
    ],
    [
      '<div class="callout"><span class="callout-icon">!</span><div>Careful</div></div>',
      'Careful',
    ],
    [
      '<pre class="x">Run:\n\n1. a -- &lt;b&gt;</pre>',
      '```text\nRun:\n\n1. a -- <b>\n```',
    ],
    [
      '<pre>Run validate <span data-x>--offline</span> first</pre>',
      '```text\nRun validate --offline first\n```',
    ],
    ['<p>a</p><script>x()</script><p>b</p>', 'a\n\nb'],
    ['<p>a</p><scr<script>x()</script>ipt>y()</SCRIPT ><p>b</p>', 'a\n\nb'],
  ])('Should_ConvertMarkup_When_ArticleContains (%s)', (html, expected) => {
    // Act
    const actual = convert(html);

    // Assert
    expect(actual.split('/docs/page/\n\n')[1]).toBe(`${expected}\n`);
  });

  it('Should_KeepCodeLiterally_When_ArticleHasACodeBlock', () => {
    // Arrange
    const code =
      '<div class="codeblock"><div class="codeblock-header"><span class="codeblock-filename">a.json</span></div><div class="codeblock-body"><button data-copy-command="{\n  &#34;A&#34;:  &#34;&lt;b&gt;&#34;\n}" data-analytics-language="json"></button><pre><code>x</code></pre></div></div>';

    // Act
    const actual = convert(code);

    // Assert
    expect(actual).toContain('a.json:\n\n```json\n{\n  "A":  "<b>"\n}\n```\n');
  });

  it('Should_LabelEachTab_When_ArticleHasTabs', () => {
    // Arrange
    const tabs =
      '<button id="tab-1" role="tab">AWS</button><button id="tab-2" role="tab">Azure</button><div role="tabpanel" aria-labelledby="tab-1"><p>one</p></div><div role="tabpanel" aria-labelledby="tab-2"><p>two</p></div>';

    // Act
    const actual = convert(tabs);

    // Assert
    expect(actual).toContain('**AWS**\n\none\n\n**Azure**\n\ntwo\n');
  });
});

describe('Plain text copies of the documentation', () => {
  it('Should_PublishACompleteCopy_When_EnglishDocsArticleIsBuilt', () => {
    // Act
    const issues = docsArticleRoutes.flatMap((route) => {
      const text = readDistFile(plainTextFile(route.path));
      const html = readDistFile(`${route.path.slice(1)}index.html`);
      const sections = html.match(/<section id="[^"]*" class="docs-section/g);
      const codeBlocks = html.match(/data-analytics-event="copy_code"/g) ?? [];
      const prose = text.replace(/^(`{3,}).*\n[\s\S]*?\n\1$/gm, '');

      return [
        text.startsWith('# ') ? '' : 'no title',
        text.includes(`Source: ${siteUrl}${route.path}`) ? '' : 'no source',
        (text.match(/^## /gm) ?? []).length >= (sections?.length ?? 1)
          ? ''
          : 'missing sections',
        (text.match(/^```/gm) ?? []).length >= codeBlocks.length * 2
          ? ''
          : 'missing code',
        /<\/?(div|span|p|a|td|li|button|script)\b/.test(
          prose.replace(/`[^`]*`/g, ''),
        )
          ? 'html left'
          : '',
      ]
        .filter((issue) => issue !== '')
        .map((issue) => `${route.path}: ${issue}`);
    });

    // Assert
    expect(issues).toEqual([]);
  });

  it('Should_JoinEveryArticle_When_LlmsFullTxtIsBuilt', () => {
    // Arrange
    const full = readDistFile('llms-full.txt');

    // Act
    const missing = docsArticleRoutes.filter(
      (route) => !full.includes(readDistFile(plainTextFile(route.path))),
    );

    // Assert
    expect(missing).toEqual([]);
    expect(full.startsWith('# Envilder\n\n> ')).toBe(true);
  });

  it('Should_LinkToItsCopy_When_PageIsBuilt', () => {
    // Arrange
    const pages = [
      { file: 'index.html', href: '/llms.txt' },
      { file: 'docs/index.html', href: '/llms.txt' },
      ...docsArticleRoutes.map((route) => ({
        file: `${route.path.slice(1)}index.html`,
        href: `/${plainTextFile(route.path)}`,
      })),
    ];

    // Act
    const missing = pages.filter(({ file, href }) => {
      const html = readDistFile(file);
      return (
        !html.includes(
          `<link rel="alternate" type="text/plain" href="${href}"`,
        ) || !/<a [^>]*href="\/llms\.txt"/.test(html)
      );
    });

    // Assert
    expect(missing).toEqual([]);
  });

  it('Should_TellWhenItFitsAndHowToSetItUp_When_LlmsTxtIsBuilt', () => {
    // Arrange
    const llms = readDistFile('llms.txt');
    const expected = [
      '## When Envilder fits',
      '## When another tool fits better',
      '## Set it up',
      'npx envilder validate --offline',
      'npx envilder exec -- ',
      `${siteUrl}/llms-full.txt`,
      `${siteUrl}/docs/ai-assistants/`,
    ];

    // Act
    const missing = expected.filter((text) => !llms.includes(text));

    // Assert
    expect(missing).toEqual([]);
  });

  it.each([
    'index.html',
    'ca/index.html',
    'es/index.html',
    'docs/ai-assistants/index.html',
  ])('Should_OfferTheMessageForAnyAssistant_When_%s_IsBuilt', (file) => {
    // Arrange
    const html = readDistFile(file);

    // Act
    const message = html.match(
      /data-copy-command="([^"]*)"[^>]*data-analytics-content-id="ai-message"/,
    )?.[1];

    // Assert
    expect(message).toContain(`${siteUrl}/llms.txt`);
    expect(message).toContain('npx envilder validate --offline');
    expect(message).toContain('npx envilder exec');
  });
});
