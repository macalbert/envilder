/**
 * Runs shell scripts for a Rust crate of this repository in the official Rust
 * image, so nobody needs a local toolchain.
 */
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Keep the version in step with the rust-toolchain.toml of every crate.
const RUST_IMAGE =
  'rust:1.101.0-slim@sha256:80ef3a39857119e38e07dec5b547e64e0834a0454a94786fd3b4addf82d18f97';
export const REPOSITORY = path.resolve(fileURLToPath(import.meta.url), '../..');

export function runInRustImage(crate, script, stdout = 'inherit') {
  return execFileSync(
    'docker',
    [
      'run',
      '--rm',
      `--volume=${REPOSITORY}:/repository`,
      // Only downloads are reused. Build output stays in the container: shared
      // between checkouts, one could read what another one compiled.
      '--volume=envilder-core-rustup:/usr/local/rustup',
      '--volume=envilder-core-cargo:/usr/local/cargo/registry',
      '--env=CARGO_TARGET_DIR=/target',
      `--workdir=/repository/${crate}`,
      RUST_IMAGE,
      'sh',
      '-c',
      script,
    ],
    {
      encoding: 'utf-8',
      maxBuffer: 64 * 1024 * 1024,
      stdio: ['ignore', stdout, 'inherit'],
    },
  );
}

export function runCommand(commands, script) {
  const command = commands[process.argv[2]];
  if (command === undefined) {
    console.error(`Usage: node ${script} <${Object.keys(commands).join('|')}>`);
    process.exit(1);
  }
  command();
}
