/**
 * Checks and builds the native CLI (`src/envilder-cli`) in the official Rust
 * image.
 *
 *   node scripts/cli.mjs check    formatting, lints and tests
 *   node scripts/cli.mjs format   formats the Rust sources and tests
 *   node scripts/cli.mjs build    builds the Linux binary into dist/
 */
import { runCommand, runInRustImage } from './rust-docker.mjs';

const CRATE = 'src/envilder-cli';

runCommand(
  {
    check: () =>
      runInRustImage(
        CRATE,
        'cargo fmt --check && cargo clippy --locked --all-targets -- -D warnings && cargo test --locked',
      ),
    format: () => runInRustImage(CRATE, 'cargo fmt'),
    build: () =>
      runInRustImage(
        CRATE,
        'cargo build --locked --release && mkdir -p dist && cp /target/release/envilder dist/envilder',
      ),
  },
  'scripts/cli.mjs',
);
