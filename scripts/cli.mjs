/**
 * Checks and builds the native CLI (`src/envilder-cli`) in the official Rust
 * image.
 *
 *   node scripts/cli.mjs check    formatting, lints and tests
 *   node scripts/cli.mjs format   formats the Rust sources and tests
 *   node scripts/cli.mjs build    builds the Linux binary into dist/
 *   node scripts/cli.mjs release  builds the static Linux binary that ships,
 *                                 into dist/release/
 */
import { RUST_MUSL_IMAGE, runCommand, runInRustImage } from './rust-docker.mjs';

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
    release: () =>
      runInRustImage(
        CRATE,
        'target="$(rustc --print host-tuple)" && cargo build --locked --release --target "$target" && mkdir -p dist/release && cp "/target/$target/release/envilder" dist/release/envilder',
        'inherit',
        RUST_MUSL_IMAGE,
      ),
  },
  'scripts/cli.mjs',
);
