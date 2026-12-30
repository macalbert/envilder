/**
 * Assembles the npm packages of the native CLI: one per platform with its
 * binary, and `envilder` with the launcher. It publishes nothing.
 *
 *   node scripts/npm-packages.mjs --binaries <dir> --out <dir> [--platform <os-cpu>]...
 *
 * `<dir>` holds `envilder-<os-cpu>/envilder[.exe]` for each platform.
 */
import {
  chmodSync,
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';

const REPOSITORY = path.resolve(fileURLToPath(import.meta.url), '../..');
const LAUNCHER = 'src/envilder-cli/npm/launcher.js';

export const PLATFORMS = [
  'linux-x64',
  'linux-arm64',
  'darwin-x64',
  'darwin-arm64',
  'win32-x64',
  'win32-arm64',
];

export function assemblePackages({ binaries, out, platforms = PLATFORMS }) {
  const unknown = platforms.filter((it) => !PLATFORMS.includes(it));
  if (unknown.length > 0) {
    throw new Error(`Unknown platform: ${unknown.join(', ')}`);
  }
  const root = JSON.parse(
    readFileSync(path.join(REPOSITORY, 'package.json'), 'utf-8'),
  );
  return [
    ...platforms.map((it) => assemblePlatform(root, binaries, out, it)),
    assembleLauncher(root, out),
  ];
}

function assemblePlatform(root, binaries, out, platform) {
  const [os, cpu] = platform.split('-');
  const binaryName = os === 'win32' ? 'envilder.exe' : 'envilder';
  const binary = path.join(binaries, `envilder-${platform}`, binaryName);
  if (!existsSync(binary)) {
    throw new Error(`Missing binary: ${binary}`);
  }
  const directory = path.join(out, `cli-${platform}`);
  const target = path.join(directory, 'bin', binaryName);
  mkdirSync(path.dirname(target), { recursive: true });
  copyFileSync(binary, target);
  // Downloaded artifacts lose the executable bit, and npm keeps the file mode.
  chmodSync(target, 0o755);
  writePackage(root, directory, {
    name: platformPackage(platform),
    description: `Envilder native binary for ${platform}.`,
    os: [os],
    cpu: [cpu],
    preferUnplugged: true,
    files: ['bin'],
  });
  writeFileSync(
    path.join(directory, 'README.md'),
    `# ${platformPackage(platform)}\n\nThe Envilder binary for ${platform}. Install [envilder](https://www.npmjs.com/package/envilder), which picks it for you.\n`,
  );
  return directory;
}

/** Lists every platform even when only some are assembled: same manifest. */
function assembleLauncher(root, out) {
  const directory = path.join(out, 'envilder');
  mkdirSync(path.join(directory, 'bin'), { recursive: true });
  copyFileSync(
    path.join(REPOSITORY, LAUNCHER),
    path.join(directory, 'bin', 'envilder.js'),
  );
  copyFileSync(
    path.join(REPOSITORY, 'README.md'),
    path.join(directory, 'README.md'),
  );
  writePackage(root, directory, {
    name: root.name,
    description: root.description,
    keywords: root.keywords,
    type: 'module',
    bin: { envilder: 'bin/envilder.js' },
    files: ['bin'],
    engines: root.engines,
    optionalDependencies: Object.fromEntries(
      PLATFORMS.map((it) => [platformPackage(it), root.version]),
    ),
  });
  return directory;
}

function platformPackage(platform) {
  return `@envilder/cli-${platform}`;
}

function writePackage(root, directory, manifest) {
  const { version, license, author, homepage, repository, bugs } = root;
  const content = {
    ...manifest,
    version,
    license,
    author,
    homepage,
    repository,
    bugs,
    publishConfig: { access: 'public' },
  };
  writeFileSync(
    path.join(directory, 'package.json'),
    `${JSON.stringify(content, null, 2)}\n`,
  );
  copyFileSync(
    path.join(REPOSITORY, 'LICENSE'),
    path.join(directory, 'LICENSE'),
  );
}

function main() {
  const { values } = parseArgs({
    options: {
      binaries: { type: 'string' },
      out: { type: 'string' },
      platform: { type: 'string', multiple: true },
    },
  });
  if (!values.binaries || !values.out) {
    console.error(
      'Usage: node scripts/npm-packages.mjs --binaries <dir> --out <dir> [--platform <os-cpu>]...',
    );
    process.exit(1);
  }
  const directories = assemblePackages({
    binaries: values.binaries,
    out: values.out,
    platforms: values.platform,
  });
  console.log(directories.join('\n'));
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  main();
}
