import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { assemblePackages, PLATFORMS } from '../../scripts/npm-packages.mjs';

const rootPackage = JSON.parse(readFileSync('package.json', 'utf-8'));

describe('npm packages of the native CLI', () => {
  let workspace: string;
  let binaries: string;
  let out: string;

  const addBinary = (platform: string) => {
    const directory = join(binaries, `envilder-${platform}`);
    const name = platform.startsWith('win32') ? 'envilder.exe' : 'envilder';
    mkdirSync(directory, { recursive: true });
    writeFileSync(join(directory, name), `fake binary of ${platform}`);
  };

  const readPackage = (folder: string) =>
    JSON.parse(readFileSync(join(out, folder, 'package.json'), 'utf-8'));

  beforeEach(() => {
    workspace = mkdtempSync(join(tmpdir(), 'envilder-packages-'));
    binaries = join(workspace, 'binaries');
    out = join(workspace, 'out');
  });

  afterEach(() => {
    rmSync(workspace, { recursive: true, force: true });
  });

  it('Should_CreateOnePackagePerPlatform_When_EveryBinaryExists', () => {
    // Arrange
    PLATFORMS.forEach(addBinary);

    // Act
    assemblePackages({ binaries, out });

    // Assert
    const actual = PLATFORMS.map((platform) => {
      const { name, version, os, cpu, libc } = readPackage(`cli-${platform}`);
      return { name, version, os, cpu, libc };
    });
    expect(actual).toEqual(
      PLATFORMS.map((platform) => ({
        name: `@envilder/cli-${platform}`,
        version: rootPackage.version,
        os: [platform.split('-')[0]],
        cpu: [platform.split('-')[1]],
        libc: undefined,
      })),
    );
  });

  it('Should_PinEveryPlatformPackage_When_AssemblingTheLauncher', () => {
    // Arrange
    PLATFORMS.forEach(addBinary);

    // Act
    assemblePackages({ binaries, out });

    // Assert
    const actual = readPackage('envilder');
    expect(actual).toMatchObject({
      name: 'envilder',
      version: rootPackage.version,
      bin: { envilder: 'bin/envilder.js' },
      engines: rootPackage.engines,
      repository: rootPackage.repository,
    });
    expect(actual.optionalDependencies).toEqual(
      Object.fromEntries(
        PLATFORMS.map((platform) => [
          `@envilder/cli-${platform}`,
          rootPackage.version,
        ]),
      ),
    );
  });

  it('Should_ShipAnExecutableBinary_When_CopyingIt', () => {
    // Arrange
    PLATFORMS.forEach(addBinary);

    // Act
    assemblePackages({ binaries, out });

    // Assert
    const actual = join(out, 'cli-linux-x64', 'bin', 'envilder');
    expect(readFileSync(actual, 'utf-8')).toBe('fake binary of linux-x64');
    const isExecutable = (statSync(actual).mode & 0o111) !== 0;
    expect(isExecutable).toBe(process.platform !== 'win32');
  });

  it('Should_FailNamingTheFile_When_ABinaryIsMissing', () => {
    // Arrange
    PLATFORMS.filter((it) => it !== 'darwin-x64').forEach(addBinary);

    // Act
    const action = () => assemblePackages({ binaries, out });

    // Assert
    expect(action).toThrow(join('envilder-darwin-x64', 'envilder'));
  });

  it('Should_AssembleOnlyTheGivenPlatforms_When_TheyAreNamed', () => {
    // Arrange
    addBinary('win32-arm64');

    // Act
    const actual = assemblePackages({
      binaries,
      out,
      platforms: ['win32-arm64'],
    });

    // Assert
    expect(actual).toEqual([
      join(out, 'cli-win32-arm64'),
      join(out, 'envilder'),
    ]);
  });

  it('Should_RejectThePlatform_When_ItIsNotBuilt', () => {
    // Arrange
    const platforms = ['linux-riscv64'];

    // Act
    const action = () => assemblePackages({ binaries, out, platforms });

    // Assert
    expect(action).toThrow('linux-riscv64');
  });
});
