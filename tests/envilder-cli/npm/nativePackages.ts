import { chmodSync, copyFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { assemblePackages, PLATFORMS } from '../../../scripts/npm-packages.mjs';

export const HOST_PLATFORM = `${process.platform}-${process.arch}`;
export const BINARY_NAME =
  process.platform === 'win32' ? 'envilder.exe' : 'envilder';

/** Assembles all the packages, with a placeholder for the other platforms. */
export function assembleWithHostBinary(
  workspace: string,
  hostBinary: string,
): string {
  const binaries = join(workspace, 'binaries');
  for (const platform of PLATFORMS) {
    const directory = join(binaries, `envilder-${platform}`);
    const name = platform.startsWith('win32') ? 'envilder.exe' : 'envilder';
    mkdirSync(directory, { recursive: true });
    writeFileSync(join(directory, name), 'not a binary of this machine');
  }
  const host = join(binaries, `envilder-${HOST_PLATFORM}`, BINARY_NAME);
  copyFileSync(hostBinary, host);
  chmodSync(host, 0o755);
  const out = join(workspace, 'packages');
  assemblePackages({ binaries, out });
  return out;
}
