/**
 * Checks the shared Rust core (`src/core`), native and WebAssembly, and builds
 * its WebAssembly module in the official Rust image, so nobody needs a local
 * toolchain and every machine produces the same module.
 *
 *   node scripts/core.mjs check    formatting, lints and tests
 *   node scripts/core.mjs format   formats the Rust sources and tests
 *   node scripts/core.mjs build    regenerates the module the CLI embeds
 *   node scripts/core.mjs verify   fails when that module is stale
 *   node scripts/core.mjs coverage writes src/core/coverage/lcov.info
 */
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import {
  COVERAGE_SCRIPT,
  REPOSITORY,
  runCommand,
  runInRustImage,
} from './rust-docker.mjs';

const CRATE = 'src/core';
const WASM_FILE = '/target/wasm32-unknown-unknown/release/envilder_core.wasm';
const GENERATED_FILE = path.join(
  REPOSITORY,
  'src/envilder/core/infrastructure/rustCore/envilderCoreWasm.generated.ts',
);

const commands = {
  check: () =>
    runInRustImage(
      CRATE,
      'cargo fmt --check && cargo clippy --locked --all-targets -- -D warnings && cargo clippy --locked --target wasm32-unknown-unknown -- -D warnings && cargo test --locked',
    ),
  format: () => runInRustImage(CRATE, 'cargo fmt'),
  coverage: () => runInRustImage(CRATE, COVERAGE_SCRIPT),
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
    CRATE,
    `RUSTC_WRAPPER=./portable-rustc.sh cargo build --locked --release --target wasm32-unknown-unknown && base64 -w0 ${WASM_FILE}`,
    'pipe',
  );
  return [
    '// Generated from src/core by `pnpm core:build`. Do not edit.',
    'export const ENVILDER_CORE_WASM_BASE64: string =',
    `  '${base64}';`,
    '',
  ].join('\n');
}

runCommand(commands, 'scripts/core.mjs');
