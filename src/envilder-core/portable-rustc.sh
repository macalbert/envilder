#!/bin/sh
# Cargo derives `metadata` from the host, which changes the order of the
# compiled functions: https://github.com/rust-lang/cargo/issues/8140
rustc=$1
shift
for argument in "$@"; do
  shift
  case $argument in
    metadata=*) argument="metadata=$CARGO_PKG_NAME-$CARGO_PKG_VERSION" ;;
  esac
  set -- "$@" "$argument"
done
exec "$rustc" "$@"
