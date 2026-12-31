import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join, posix } from 'node:path';
import { pathToFileURL } from 'node:url';

export const PENDING_LIST = 'scripts/check-repository-layout.pending.txt';

const RULES =
  'See "Where everything goes" in CONTRIBUTING.md#where-everything-goes.';

// Every pattern matches a file name; `test` captures the name of the source.
const LANGUAGES = [
  {
    code: /^(.+)\.(?:[cm]?[jt]s|[jt]sx|astro)$/,
    test: /^(.+)\.(?:test|spec)\.(?:[cm]?[jt]s|[jt]sx)$/,
    testName: (name, file) =>
      file.endsWith('x') ? `${name}.test.tsx` : `${name}.test.ts`,
  },
  {
    code: /^(.+)\.rs$/,
    test: /^(.+)_test\.rs$/,
    testName: (name) => `${name}_test.rs`,
  },
  {
    code: /^(.+)\.cs$/,
    test: /^(.+)Tests\.cs$/,
    testName: (name) => `${name}Tests.cs`,
  },
  {
    code: /^(.+)\.py$/,
    test: /^test_(.+)\.py$/,
    testName: (name) => `test_${name}.py`,
  },
];

const FIXED_BY_A_TOOL =
  /^(?:conftest\.py|__init__\.py|vitest\.config\.ts|GlobalSuppressions\.cs|.+\.d\.ts)$/;
const FOLDERS_OF_PACKAGES = /^(?:sdks|lambdas|apps)$/;

function foldersOf(path) {
  return path.split('/').slice(0, -1);
}

function languageOf(path) {
  const file = posix.basename(path);
  return FIXED_BY_A_TOOL.test(file)
    ? undefined
    : LANGUAGES.find(({ code }) => code.test(file));
}

function isTest(path) {
  return languageOf(path)?.test.test(posix.basename(path)) ?? false;
}

/** Drops the root `tests` and every `src`, so both trees can be compared. */
function mirroredFolders(path) {
  const folders = foldersOf(path).filter((folder) => folder !== 'src');
  return folders[0] === 'tests' ? folders.slice(1) : folders;
}

/** Spells a name without case or separators, to suggest a near match. */
function looseName(name) {
  return name.toLowerCase().replace(/[-_]/g, '');
}

function sourceOf(path) {
  const file = posix.basename(path);
  const language = languageOf(path);
  const name = file.match(language.code)[1];
  const folders = mirroredFolders(path);
  return {
    language,
    folders,
    looseName: looseName(name),
    testPath: ['tests', ...folders, language.testName(name, file)].join('/'),
  };
}

function isSource(path) {
  return (
    /^(?:src|scripts)\//.test(path) &&
    languageOf(path) !== undefined &&
    !isTest(path)
  );
}

function sharedDepth(left, right) {
  const end = left.findIndex((folder, index) => folder !== right[index]);
  return end === -1 ? left.length : end;
}

/** Returns where the tests of the closest sources with that name belong. */
function destinationsOf(test, sources) {
  const language = languageOf(test);
  const name = looseName(posix.basename(test).match(language.test)[1]);
  const folders = mirroredFolders(test);
  const candidates = sources
    .filter(
      (source) => source.language === language && source.looseName === name,
    )
    .map((source) => ({
      testPath: source.testPath,
      depth: sharedDepth(source.folders, folders),
    }));
  const closest = Math.max(
    Math.min(1, folders.length),
    ...candidates.map(({ depth }) => depth),
  );
  return [
    ...new Set(
      candidates
        .filter(({ depth }) => depth === closest)
        .map(({ testPath }) => testPath),
    ),
  ];
}

function misplacedTest(path, sources) {
  const destinations = destinationsOf(path, sources);
  if (destinations.length > 0) {
    return { path, problem: `its place is ${destinations.join(' or ')}` };
  }
  const folder = ['tests', ...packageOf(path)].join('/');
  return {
    path,
    problem: `no source file has that name: merge it into the test of the file it covers, under ${folder}, or move it to e2e/ when it covers no single file`,
  };
}

function packageOf(path) {
  const folders = mirroredFolders(path);
  return folders.slice(0, FOLDERS_OF_PACKAGES.test(folders[0]) ? 2 : 1);
}

function isMisplacedHelper(path) {
  return (
    path.startsWith('tests/') &&
    languageOf(path) !== undefined &&
    !isTest(path) &&
    !foldersOf(path).includes('support')
  );
}

function misplacedHelper(path) {
  const support = ['tests', ...packageOf(path), 'support'].join('/');
  return {
    path,
    problem: `a test helper belongs in ${support}/${posix.basename(path)}, and a test needs the affix of its language`,
  };
}

function nestedSrcFolders(paths) {
  const nested = paths.flatMap((path) => {
    const folders = foldersOf(path);
    return folders
      .map((_, index) => folders.slice(0, index + 1))
      .filter(
        (folder) =>
          folder.length > 1 && folder[0] === 'src' && folder.at(-1) === 'src',
      )
      .map((folder) => folder.join('/'));
  });
  return [...new Set(nested)].map((path) => ({
    path,
    problem: `no folder inside the root src may be named src: move its contents up to ${posix.dirname(path)} or rename it`,
  }));
}

/**
 * Lists the paths that break the layout rules of ADR-0016: folders named
 * `src` inside `src`, tests that do not mirror a source file, and helpers
 * outside `support`.
 */
export function findViolations(paths) {
  const sources = paths.filter(isSource).map(sourceOf);
  const expected = new Set(sources.map(({ testPath }) => testPath));
  const tests = paths.filter(
    (path) => isTest(path) && !path.startsWith('e2e/') && !expected.has(path),
  );
  return [
    ...nestedSrcFolders(paths),
    ...tests.map((path) => misplacedTest(path, sources)),
    ...paths.filter(isMisplacedHelper).map(misplacedHelper),
  ];
}

function trackedFiles(cwd) {
  const output = execFileSync('git', ['ls-files', '-z'], {
    cwd,
    encoding: 'utf-8',
  });
  return [...new Set(output.split('\0'))].filter(
    (path) => path !== '' && existsSync(join(cwd, path)),
  );
}

function pendingEntries(cwd) {
  return readFileSync(join(cwd, PENDING_LIST), 'utf-8')
    .split(/\r?\n/)
    .map((path, index) => ({ path, line: index + 1 }))
    .filter(({ path }) => path !== '');
}

/**
 * Checks the tracked files of the repository at `cwd` against the rules and
 * the list of known pending paths, and returns the exit code and message.
 */
export function checkRepository(cwd) {
  const violations = findViolations(trackedFiles(cwd));
  const pending = pendingEntries(cwd);
  const violating = new Set(violations.map(({ path }) => path));
  const known = new Set(pending.map(({ path }) => path));
  const errors = [
    ...violations
      .filter(({ path }) => !known.has(path))
      .map(
        ({ path, problem }) =>
          `::error file=${path}::${path}: ${problem}. ${RULES}`,
      ),
    ...pending
      .filter(({ path }) => !violating.has(path))
      .map(
        ({ path, line }) =>
          `::error file=${PENDING_LIST},line=${line}::${path} no longer breaks a rule: remove it from the list. ${RULES}`,
      ),
  ];
  if (errors.length > 0) {
    return { exitCode: 1, message: errors.join('\n') };
  }
  const noun = known.size === 1 ? 'path' : 'paths';
  return {
    exitCode: 0,
    message: `Repository layout is right, with ${known.size} known pending ${noun}.`,
  };
}

function main() {
  const { exitCode, message } = checkRepository(process.cwd());
  console.log(message);
  process.exitCode = exitCode;
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  main();
}
