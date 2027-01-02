import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ARTICLE_START = '<header class="docs-header';
const ARTICLE_END = '<nav class="docs-pager';
const ATTRIBUTES = '(?:"[^"]*"|[^>"])*';
const CODE_BLOCK = new RegExp(
  `<div class="codeblock"${ATTRIBUTES}>[\\s\\S]*?</pre>\\s*</div>\\s*</div>`,
  'g',
);
const ENTITIES = {
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
  amp: '&',
};

function decode(text) {
  return text.replace(/&(#x?[\da-f]+|[a-z]+);/gi, (entity, name) => {
    if (!name.startsWith('#')) {
      return ENTITIES[name] ?? entity;
    }

    const hexadecimal = name[1].toLowerCase() === 'x';
    return String.fromCodePoint(
      Number.parseInt(name.slice(hexadecimal ? 2 : 1), hexadecimal ? 16 : 10),
    );
  });
}

function attribute(tag, name) {
  return tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1] ?? '';
}

function element(name) {
  return new RegExp(`<${name}\\b(${ATTRIBUTES})>([\\s\\S]*?)</${name}>`, 'g');
}

function withoutScripts(html) {
  let current = html;
  let previous;
  do {
    previous = current;
    current = current.replace(/<(script|style)\b[\s\S]*?<\/\1\b[^>]*>/gi, '');
  } while (current !== previous);

  return current;
}

function toFence(block) {
  const filename = block.match(/codeblock-filename"[^>]*>([^<]*)</)?.[1];
  const code = decode(attribute(block, 'data-copy-command'));
  const language = attribute(block, 'data-analytics-language');
  const fence = code.includes('```') ? '````' : '```';
  const caption = filename ? `${decode(filename)}:\n\n` : '';

  return `${caption}${fence}${language}\n${code}\n${fence}`;
}

function toInline(html, url) {
  return html
    .replace(element('code'), (_, __, text) => `\`${text}\``)
    .replace(element('(?:strong|b)'), (_, __, text) => `**${text.trim()}**`)
    .replace(element('a'), (_, attributes, text) => {
      const href = new URL(decode(attribute(attributes, 'href')), url).href;
      return `[${text.trim()}](${href})`;
    })
    .replace(/<br\b[^>]*>/g, ' ');
}

function toTable(_, __, body) {
  const rows = [...body.matchAll(element('tr'))].map(([, , row]) =>
    [...row.matchAll(element('t[hd]'))].map(([, , cell]) =>
      cell.trim().replaceAll('|', '\\|'),
    ),
  );
  const [header, ...rest] = rows.map((cells) => `| ${cells.join(' | ')} |`);
  const divider = `| ${rows[0].map(() => '---').join(' | ')} |`;

  return `\n\n${[header, divider, ...rest].join('\n')}\n\n`;
}

function toList(marker) {
  return (_, __, body) => {
    const items = [...body.matchAll(element('li'))].map(
      ([, , item], index) => `${marker(index)} ${item.trim()}`,
    );
    return `\n\n${items.join('\n')}\n\n`;
  };
}

function labelTabs(html) {
  const labels = new Map(
    [...html.matchAll(element('button'))]
      .filter(([, attributes]) => attribute(attributes, 'role') === 'tab')
      .map(([, attributes, label]) => [attribute(attributes, 'id'), label]),
  );

  return html
    .replace(element('button'), '')
    .replace(
      new RegExp(`<div\\b${ATTRIBUTES}role="tabpanel"${ATTRIBUTES}>`, 'g'),
      (tag) =>
        `\n\n**${labels.get(attribute(tag, 'aria-labelledby')).trim()}**\n\n`,
    );
}

const withoutTags = (html) =>
  html.replace(new RegExp(`</?[a-z][\\w-]*\\b${ATTRIBUTES}>`, 'gi'), '');

/** Markdown of a built docs page: title, source address and every section. */
export function articleToMarkdown(html, url) {
  const start = html.indexOf(ARTICLE_START);
  const end = html.indexOf(ARTICLE_END);
  if (start === -1 || end < start) {
    throw new Error(`Cannot find the article body of ${url}`);
  }

  const fences = [];
  const keepFence = (fence) => {
    fences.push(fence);
    return `\n\n\uE000${fences.length - 1}\uE000\n\n`;
  };
  const article = withoutScripts(html.slice(start, end))
    .replace(CODE_BLOCK, (block) => keepFence(toFence(block)))
    .replace(element('pre'), (_, __, text) =>
      keepFence(`\`\`\`text\n${decode(withoutTags(text))}\n\`\`\``),
    )
    .replace(/<svg\b[\s\S]*?<\/svg>/g, '')
    .replace(/<span class="callout-icon"[\s\S]*?<\/span>/g, '');
  const blocks = toInline(labelTabs(article), url)
    .replace(element('table'), toTable)
    .replace(
      element('ol'),
      toList((index) => `${index + 1}.`),
    )
    .replace(
      element('ul'),
      toList(() => '-'),
    )
    .replace(
      /<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/g,
      (_, level, text) => `\n\n${'#'.repeat(Number(level))} ${text.trim()}\n\n`,
    )
    .replace(/<\/?(?:p|div|section|header)\b[^>]*>/g, '\n\n');
  const text = decode(withoutTags(blocks))
    .replace(/[^\S\n]+/g, ' ')
    .replace(/ ?\n ?/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
    .replace(/^(# .*)$/m, `$1\n\nSource: ${url}`)
    .replace(/\uE000(\d+)\uE000/g, (_, index) => fences[Number(index)]);

  return `${text}\n`;
}

/**
 * Writes a plain text copy of every docs article next to its page
 * (/docs/map-file/ gets /docs/map-file.txt), plus llms-full.txt with all of them.
 * The extension is .txt because the CDN redirects unknown ones to a folder.
 */
export function plainTextDocs() {
  let site = '';

  return {
    name: 'plain-text-docs',
    hooks: {
      'astro:config:done': ({ config }) => {
        site = config.site;
      },
      'astro:build:done': ({ dir, logger }) => {
        const dist = fileURLToPath(dir);
        const llms = readFileSync(join(dist, 'llms.txt'), 'utf-8');
        const paths = new Set(
          [...llms.matchAll(/\]\(([^)]+\/docs\/[^)]+\/)\)/g)]
            .filter(([, url]) => url.startsWith(site))
            .map(([, url]) => new URL(url).pathname),
        );
        const articles = [...paths].map((path) => {
          const html = readFileSync(join(dist, path, 'index.html'), 'utf-8');
          const text = articleToMarkdown(html, new URL(path, site).href);
          writeFileSync(join(dist, `${path.slice(0, -1)}.txt`), text);
          return text;
        });

        writeFileSync(
          join(dist, 'llms-full.txt'),
          [llms, ...articles].join('\n---\n\n'),
        );
        logger.info(`${articles.length} plain text pages written`);
      },
    },
  };
}
