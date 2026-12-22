// Regenerates docs/diagrams/*.svg from the archify specs in this folder.
// Usage: node docs/diagrams/src/build.mjs <path-to-archify-package> [diagram...]
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const SOURCE_DIR = import.meta.dirname;
const OUTPUT_DIR = path.dirname(SOURCE_DIR);
const STEPS_FILE = 'flow-steps.json';

const [archifyDir, ...requested] = process.argv.slice(2);
if (!archifyDir) {
  console.error('Usage: node build.mjs <path-to-archify-package> [diagram...]');
  process.exit(1);
}

const cli = path.resolve(archifyDir, 'bin/archify.mjs');
const flowSteps = readJson(STEPS_FILE);
const names = requested.length
  ? requested
  : fs
      .readdirSync(SOURCE_DIR)
      .filter((file) => file.endsWith('.json') && file !== STEPS_FILE)
      .map((file) => path.basename(file, '.json'));

const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'diagrams-'));
try {
  for (const name of names) {
    buildDiagram(name);
  }
} finally {
  fs.rmSync(tempDir, { recursive: true, force: true });
}

function buildDiagram(name) {
  const type = readJson(`${name}.json`).diagram_type;
  // The layered architecture has unavoidable line crossings, which the
  // stricter "showcase" profile rejects.
  const quality = name === 'architecture' ? 'standard' : 'showcase';
  execFileSync(
    process.execPath,
    [
      cli,
      'export-svg',
      type,
      path.join(SOURCE_DIR, `${name}.json`),
      path.join(tempDir, name),
      '--theme',
      'both',
      '--animate-flow',
      '--quality',
      quality,
    ],
    { stdio: ['ignore', 'ignore', 'inherit'] },
  );
  for (const theme of ['light', 'dark']) {
    const file = `${name}-${theme}.svg`;
    const svg = fs.readFileSync(path.join(tempDir, file), 'utf8');
    fs.writeFileSync(path.join(OUTPUT_DIR, file), addFlowLoop(svg, name, type));
    console.log(file);
  }
}

// archify animates only sequence diagrams, and only for a few seconds.
// Replace that with an endless loop that highlights one step at a time.
function addFlowLoop(source, name, type) {
  const svg = dropUnusedFonts(source);
  const { body, stepCount, seconds } =
    type === 'sequence' ? loopMessages(svg) : loopConnections(svg, name);

  const styleEnd = body.lastIndexOf(']]></style>');
  if (styleEnd < 0) {
    throw new Error(`${name}: no <style> block found in the archify export`);
  }
  const css = flowCss(stepCount, seconds);
  return `${(body.slice(0, styleEnd) + css + body.slice(styleEnd))
    .replace(/[ \t]+$/gm, '')
    .trimEnd()}\n`;
}

function loopMessages(svg) {
  const seconds = 0.9;
  let stepCount = 0;
  const body = svg.replace(
    /<g data-archify-flow-pulse="finite"[\s\S]*?<\/g>/,
    (group) => {
      const paths = [
        ...group.matchAll(/<path d="([^"]+)"[^>]*?stroke="([^"]+)"/g),
      ];
      stepCount = paths.length;
      const loops = paths.map(
        ([, d, stroke], step) =>
          `<path d="${d}" class="flow" stroke="${stroke}" style="animation-delay:${(step * seconds).toFixed(1)}s"/>`,
      );
      return `<g aria-hidden="true" pointer-events="none">${loops.join('')}</g>`;
    },
  );
  if (!stepCount) {
    throw new Error('No message flow found in the archify export');
  }
  return { body, stepCount, seconds };
}

function loopConnections(svg, name) {
  const seconds = 1.8;
  const steps = flowSteps[name];
  if (!steps) {
    throw new Error(`${name}: add its connection steps to ${STEPS_FILE}`);
  }
  const body = svg.replace(/<path [^>]*data-edge-key="[^>]*\/>/g, (edge) => {
    const id = attribute(edge, 'data-edge-id');
    const step = steps.findIndex((ids) => ids.includes(id));
    if (step < 0) {
      throw new Error(`${name}: connection "${id}" is not in ${STEPS_FILE}`);
    }
    return `${edge}<path d="${attribute(edge, 'd')}" class="${attribute(edge, 'class')} flow" aria-hidden="true" pointer-events="none" style="animation-delay:${(step * seconds).toFixed(1)}s"/>`;
  });
  return { body, stepCount: steps.length, seconds };
}

function flowCss(stepCount, seconds) {
  const share = 100 / stepCount;
  const percent = (value) => `${value.toFixed(2)}%`;
  const distance = Math.round(seconds / 0.45) * 20;
  return `
svg .flow{fill:none;stroke-width:3.4;stroke-linecap:round;stroke-dasharray:4 16;opacity:0;animation:flow ${(stepCount * seconds).toFixed(1)}s linear infinite}
@keyframes flow{0%{opacity:0;stroke-dashoffset:${distance}}${percent(share * 0.12)}{opacity:1}${percent(share * 0.88)}{opacity:1}${percent(share)}{opacity:0;stroke-dashoffset:0}100%{opacity:0;stroke-dashoffset:0}}
@media (prefers-reduced-motion:reduce){svg .flow{animation:none}}
`;
}

// Keep only the Latin subset: the labels are English and each extra subset
// adds weight to every file.
function dropUnusedFonts(svg) {
  return svg.replace(
    /(?:\/\* [\w-]+ \*\/\s*)?@font-face\s*\{[^}]*\}/g,
    (rule) => (rule.includes('U+0000-00FF') ? rule : ''),
  );
}

function attribute(tag, name) {
  const value = tag.match(new RegExp(` ${name}="([^"]+)"`))?.[1];
  if (value === undefined) {
    throw new Error(`Missing ${name} in ${tag}`);
  }
  return value;
}

function readJson(file) {
  return JSON.parse(fs.readFileSync(path.join(SOURCE_DIR, file), 'utf8'));
}
