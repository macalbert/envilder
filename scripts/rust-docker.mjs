import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Keep the version in step with the rust-toolchain.toml of every crate.
const RUST_IMAGE = {
  name: 'rust:1.101.0-slim@sha256:80ef3a39857119e38e07dec5b547e64e0834a0454a94786fd3b4addf82d18f97',
  toolchainVolume: 'envilder-core-rustup',
};
// Its libc is musl, so what it builds is static and runs on every Linux.
export const RUST_MUSL_IMAGE = {
  name: 'rust:1.101.0-alpine@sha256:8d4d01b8a90fa378730b35ca7a07c6dae02c95a3b4ca5e4905807206f26ae997',
  toolchainVolume: 'envilder-core-rustup-musl',
};
const CARGO_LLVM_COV_VERSION = '0.9.4';
export const COVERAGE_SCRIPT = [
  'rustup component add llvm-tools',
  `cargo install cargo-llvm-cov --version ${CARGO_LLVM_COV_VERSION} --locked`,
  'mkdir -p coverage',
  // Branch coverage is unstable, hence RUSTC_BOOTSTRAP. With per-function data
  // llvm-cov crashes while it writes the LCOV file of the CLI.
  'RUSTC_BOOTSTRAP=1 LLVM_COV_FLAGS=--skip-functions cargo llvm-cov --branch --locked --lcov --output-path coverage/lcov.info',
].join(' && ');
export const REPOSITORY = path.resolve(fileURLToPath(import.meta.url), '../..');

export function runInRustImage(
  crate,
  script,
  stdout = 'inherit',
  image = RUST_IMAGE,
) {
  return execFileSync(
    'docker',
    [
      'run',
      '--rm',
      `--volume=${REPOSITORY}:/repository`,
      // Only downloads are reused. Build output stays in the container: shared
      // between checkouts, one could read what another one compiled.
      `--volume=${image.toolchainVolume}:/usr/local/rustup`,
      '--volume=envilder-core-cargo:/usr/local/cargo/registry',
      '--env=CARGO_TARGET_DIR=/target',
      `--workdir=/repository/${crate}`,
      image.name,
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
