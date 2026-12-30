import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { describe, expect, it, onTestFinished } from 'vitest';
import {
  checkRepository,
  findViolations,
  PENDING_LIST,
} from '../../scripts/check-repository-layout.mjs';

/** Creates a git repository whose index tracks the given files. */
function aRepository(paths: string[], pending: string[] = []): string {
  const dir = mkdtempSync(join(tmpdir(), 'check-repository-layout-'));
  onTestFinished(() => rmSync(dir, { recursive: true, force: true }));
  execFileSync('git', ['init', '--quiet'], { cwd: dir });
  for (const path of [...paths, PENDING_LIST]) {
    mkdirSync(dirname(join(dir, path)), { recursive: true });
    writeFileSync(join(dir, path), '');
  }
  writeFileSync(join(dir, PENDING_LIST), `${pending.join('\n')}\n`);
  execFileSync('git', ['add', '.'], { cwd: dir });
  return dir;
}

describe('checkRepository', () => {
  it('Should_PassAndCountPendingPaths_When_EveryViolationIsListed', () => {
    // Arrange
    const dir = aRepository(
      ['src/app/src/a.ts', 'src/app/b.ts', 'tests/app/b.test.ts'],
      ['src/app/src'],
    );

    // Act
    const actual = checkRepository(dir);

    // Assert
    expect(actual).toEqual({
      exitCode: 0,
      message: 'Repository layout is right, with 1 known pending path.',
    });
  });

  it('Should_FailWithFileAndDestination_When_ViolationIsNotListed', () => {
    // Arrange
    const dir = aRepository(['src/app/core/a.ts', 'tests/app/a.test.ts']);

    // Act
    const actual = checkRepository(dir);

    // Assert
    expect(actual).toEqual({
      exitCode: 1,
      message: expect.stringMatching(
        /^::error file=tests\/app\/a\.test\.ts::.*tests\/app\/core\/a\.test\.ts.*CONTRIBUTING\.md#where-everything-goes/,
      ),
    });
  });

  it('Should_FailAtTheLineOfTheList_When_ListedPathNoLongerViolates', () => {
    // Arrange
    const dir = aRepository(
      ['src/app/a.ts', 'src/app/src/b.ts', 'tests/app/a.test.ts'],
      ['src/app/src', 'tests/app/a.test.ts'],
    );

    // Act
    const actual = checkRepository(dir);

    // Assert
    expect(actual).toEqual({
      exitCode: 1,
      message: expect.stringMatching(
        /^::error file=scripts\/check-repository-layout\.pending\.txt,line=2::tests\/app\/a\.test\.ts .*CONTRIBUTING\.md#where-everything-goes/,
      ),
    });
  });

  it('Should_IgnoreFile_When_ItIsDeletedFromTheWorkingTree', () => {
    // Arrange
    const dir = aRepository(['src/app/a.ts', 'tests/app/gone.test.ts']);
    rmSync(join(dir, 'tests/app/gone.test.ts'));

    // Act
    const actual = checkRepository(dir);

    // Assert
    expect(actual.exitCode).toBe(0);
  });
});

describe('findViolations of nested src folders', () => {
  it('Should_ReportFolderOnce_When_SeveralFilesAreUnderNestedSrc', () => {
    // Arrange
    const paths = ['src/app/src/a.ts', 'src/app/src/deep/b.md', 'src/c.ts'];

    // Act
    const actual = findViolations(paths);

    // Assert
    expect(actual).toEqual([
      { path: 'src/app/src', problem: expect.stringContaining('src/app') },
    ]);
  });

  it('Should_ReportEachFolder_When_SrcIsNestedTwice', () => {
    // Arrange
    const paths = ['src/app/src/lib/src/a.ts'];

    // Act
    const actual = findViolations(paths).map(({ path }) => path);

    // Assert
    expect(actual).toEqual(['src/app/src', 'src/app/src/lib/src']);
  });

  it('Should_ReportNothing_When_SrcIsOnlyPartOfAName', () => {
    // Arrange
    const paths = ['src/app/src-gen/a.ts', 'src/app/src', 'docs/src/a.md'];

    // Act
    const actual = findViolations(paths);

    // Assert
    expect(actual).toEqual([]);
  });
});

describe('findViolations of the mirror', () => {
  it.each([
    ['src/app/Cli.ts', 'tests/app/Cli.test.ts'],
    ['src/app/View.tsx', 'tests/app/View.test.tsx'],
    ['src/app/Hero.astro', 'tests/app/Hero.test.ts'],
    ['src/app/launcher.js', 'tests/app/launcher.test.ts'],
    ['src/app/map_file.rs', 'tests/app/map_file_test.rs'],
    ['src/app/Client.cs', 'tests/app/ClientTests.cs'],
    ['src/app/client.py', 'tests/app/test_client.py'],
    ['src/app/src/a.ts', 'tests/app/a.test.ts'],
    ['scripts/release.mjs', 'tests/scripts/release.test.ts'],
    ['src/scripts/release.mjs', 'tests/scripts/release.test.ts'],
  ])('Should_AcceptTest_When_%s_IsMirroredBy_%s', (source, test) => {
    // Act
    const actual = findViolations([source, test]).map(({ path }) => path);

    // Assert
    expect(actual).not.toContain(test);
  });

  it.each([
    ['src/app/core/a.ts', 'tests/app/a.test.ts', 'tests/app/core/a.test.ts'],
    ['src/app/a.ts', 'src/app/a.test.ts', 'tests/app/a.test.ts'],
    ['src/app/a.ts', 'tests/app/a.spec.ts', 'tests/app/a.test.ts'],
    ['src/app/a.ts', 'tests/app/support/a.test.ts', 'tests/app/a.test.ts'],
    ['src/app/FileStore.ts', 'tests/app/fileStore.test.ts', 'FileStore.test'],
    ['src/py/pkg/a.py', 'tests/py/test_a.py', 'tests/py/pkg/test_a.py'],
    ['src/net/Io/Disk.cs', 'tests/net/DiskTests.cs', 'net/Io/DiskTests.cs'],
    ['src/rs/io/disk.rs', 'tests/rs/disk_test.rs', 'rs/io/disk_test.rs'],
  ])('Should_NameDestination_When_%s_IsTestedBy_%s', (source, test, target) => {
    // Act
    const actual = findViolations([source, test]);

    // Assert
    expect(actual).toEqual([
      { path: test, problem: expect.stringContaining(target) },
    ]);
  });

  it('Should_PreferTheClosestSource_When_SeveralHaveTheSameName', () => {
    // Arrange
    const paths = ['src/one/x/a.ts', 'src/two/x/a.ts', 'tests/two/a.test.ts'];

    // Act
    const actual = findViolations(paths);

    // Assert
    expect(actual).toEqual([
      {
        path: 'tests/two/a.test.ts',
        problem: 'its place is tests/two/x/a.test.ts',
      },
    ]);
  });

  it('Should_NameTheDestination_When_TestIsAtTheRootOfTests', () => {
    // Arrange
    const paths = ['src/app/a.ts', 'tests/a.test.ts'];

    // Act
    const actual = findViolations(paths);

    // Assert
    expect(actual).toEqual([
      { path: 'tests/a.test.ts', problem: 'its place is tests/app/a.test.ts' },
    ]);
  });

  it('Should_PointToEndToEnd_When_NoSourceHasThatName', () => {
    // Arrange
    const paths = ['src/app/Cli.ts', 'tests/app/CliExec.test.ts'];

    // Act
    const actual = findViolations(paths);

    // Assert
    expect(actual).toEqual([
      {
        path: 'tests/app/CliExec.test.ts',
        problem: expect.stringMatching(/no source file.*tests\/app.*e2e\//),
      },
    ]);
  });

  it('Should_NotMatchAcrossLanguages_When_OnlyTheNameIsTheSame', () => {
    // Arrange
    const paths = ['src/app/a.rs', 'tests/app/a.test.ts'];

    // Act
    const actual = findViolations(paths).map(({ path }) => path);

    // Assert
    expect(actual).toEqual(['tests/app/a.test.ts']);
  });

  it('Should_ReportNothing_When_TestCoversNoSingleFileUnderEndToEnd', () => {
    // Arrange
    const paths = ['e2e/cli.test.ts', 'e2e/sdks/python/test_consumer.py'];

    // Act
    const actual = findViolations(paths);

    // Assert
    expect(actual).toEqual([]);
  });
});

describe('findViolations of test helpers', () => {
  it.each([
    ['tests/app/deep/fakes.ts', 'tests/app/support/fakes.ts'],
    ['tests/sdks/net/Doubles/Fake.cs', 'tests/sdks/net/support/Fake.cs'],
  ])('Should_PointToSupportOfThePackage_When_HelperIs_%s', (path, target) => {
    // Act
    const actual = findViolations([path]);

    // Assert
    expect(actual).toEqual([
      { path, problem: expect.stringContaining(target) },
    ]);
  });

  it('Should_ReportNothing_When_HelperIsInSupportOrToolFixesItsPlace', () => {
    // Arrange
    const paths = [
      'tests/app/support/fakes.ts',
      'tests/support/deep/container.py',
      'tests/app/conftest.py',
      'tests/app/domain/__init__.py',
      'tests/app/vitest.config.ts',
      'tests/app/vitest.d.ts',
      'tests/app/GlobalSuppressions.cs',
      'tests/app/package.json',
      'tests/app/__snapshots__/a.test.ts.snap',
    ];

    // Act
    const actual = findViolations(paths);

    // Assert
    expect(actual).toEqual([]);
  });
});
