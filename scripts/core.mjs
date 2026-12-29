/**
 * Checks and builds the shared Rust core (`src/envilder-core`) in the official
 * Rust image, so nobody needs a local toolchain and every machine produces the
 * same WebAssembly module.
 *
 *   node scripts/core.mjs check    formatting, lints and tests
 *   node scripts/core.mjs format   formats the Rust sources and tests
 *   node scripts/core.mjs build    regenerates the module the CLI embeds
 *   node scripts/core.mjs verify   fails when that module is stale
 */
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Keep the version in step with src/envilder-core/rust-toolchain.toml.
const RUST_IMAGE =
  'rust:1.101.0-slim@sha256:80ef3a39857119e38e07dec5b547e64e0834a0454a94786fd3b4addf82d18f97';
// The same sources give different bytes on arm64 and x64 hosts
// (https://github.com/rust-lang/cargo/issues/8140), so everyone builds on one.
const RUST_PLATFORM = 'linux/arm64';
const REPOSITORY = path.resolve(fileURLToPath(import.meta.url), '../..');
const WASM_FILE = '/target/wasm32-unknown-unknown/release/envilder_core.wasm';
const GENERATED_FILE = path.join(
  REPOSITORY,
  'src/envilder/core/infrastructure/rustCore/envilderCoreWasm.generated.ts',
);

const commands = {
  check: () =>
    runInRustImage(
      'cargo fmt --check && cargo clippy --locked --all-targets -- -D warnings && cargo clippy --locked --target wasm32-unknown-unknown -- -D warnings && cargo test --locked',
    ),
  format: () => runInRustImage('cargo fmt'),
  build: () => writeFileSync(GENERATED_FILE, generateModule()),
  verify: () => {
    if (readFileSync(GENERATED_FILE, 'utf-8') !== generateModule()) {
      console.error('❌ The Rust core module is stale. Run pnpm core:build');
      process.exit(1);
    }
  },
};

function generateModule() {
  const base64 = runInRustImage(
    `cargo build --locked --release --target wasm32-unknown-unknown && base64 -w0 ${WASM_FILE}`,
    'pipe',
  );
  return [
    '// Generated from src/envilder-core by `pnpm core:build`. Do not edit.',
    'export const ENVILDER_CORE_WASM_BASE64: string =',
    `  '${base64}';`,
    '',
  ].join('\n');
}

function runInRustImage(script, stdout = 'inherit') {
  return execFileSync(
    'docker',
    [
      'run',
      '--rm',
      `--platform=${RUST_PLATFORM}`,
      `--volume=${REPOSITORY}:/repository`,
      // Only downloads are reused. Build output stays in the container: shared
      // between checkouts, one could read what another one compiled.
      '--volume=envilder-core-rustup:/usr/local/rustup',
      '--volume=envilder-core-cargo:/usr/local/cargo/registry',
      '--env=CARGO_TARGET_DIR=/target',
      '--workdir=/repository/src/envilder-core',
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

const command = commands[process.argv[2]];
if (command === undefined) {
  console.error(
    `Usage: node scripts/core.mjs <${Object.keys(commands).join('|')}>`,
  );
  process.exit(1);
}
command();
