#!/usr/bin/env node
/** Runs the native binary that npm installed for this platform. */
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { constants } from 'node:os';
import { dirname, join } from 'node:path';
import { isatty } from 'node:tty';

const require = createRequire(import.meta.url);
const SIGNAL_EXIT_BASE = 128;
const SIGNALS_NODE_HANDLES = ['SIGUSR1', 'SIGPIPE', 'SIGXFSZ'];

main();

function main() {
  const { version, optionalDependencies } = require('../package.json');
  const platform = `${process.platform}-${process.arch}`;
  const packageName = `@envilder/cli-${platform}`;
  if (!(packageName in optionalDependencies)) {
    fail(`Envilder has no binary for ${platform}.`, [
      `Supported platforms: ${platformsOf(optionalDependencies)}.`,
      'Run Envilder on one of them.',
    ]);
    return;
  }
  const binary = locate(packageName);
  if (binary === undefined) {
    fail(`The Envilder binary for ${platform} is not installed.`, [
      `It comes in the optional dependency ${packageName}@${version}.`,
      'Install envilder again without --omit=optional or --no-optional.',
      'If a lock file made on another system left it out, recreate the lock file here.',
    ]);
    return;
  }
  run(binary, process.argv.slice(2));
}

function platformsOf(optionalDependencies) {
  return Object.keys(optionalDependencies)
    .map((name) => name.replace('@envilder/cli-', ''))
    .join(', ');
}

function locate(packageName) {
  try {
    const manifest = require.resolve(`${packageName}/package.json`);
    const name = process.platform === 'win32' ? 'envilder.exe' : 'envilder';
    return join(dirname(manifest), 'bin', name);
  } catch (error) {
    if (error.code !== 'MODULE_NOT_FOUND') {
      throw error;
    }
    return undefined;
  }
}

function run(binary, args) {
  // Before `spawn`, which can return after the binary is already running.
  const stopForwarding = forwardSignals((signal) => child.kill(signal));
  const child = spawn(binary, args, { stdio: 'inherit' });
  child.once('error', (error) => {
    stopForwarding();
    fail(`Envilder cannot start its binary (${error.code}).`, [
      `File: ${binary}`,
      'Reinstall envilder, then run the command again.',
    ]);
  });
  child.once('exit', (code, signal) => {
    stopForwarding();
    finish(code, signal);
  });
}

function forwardSignals(relay) {
  const listeners =
    process.platform === 'win32'
      ? outliveConsoleSignals()
      : relaySignals(relay);
  for (const [signal, listener] of Object.entries(listeners)) {
    process.on(signal, listener);
  }
  return () => {
    for (const [signal, listener] of Object.entries(listeners)) {
      process.removeListener(signal, listener);
    }
  };
}

/** The console already delivers them to the binary, and `kill` would end it. */
function outliveConsoleSignals() {
  const ignore = () => {};
  return { SIGINT: ignore, SIGBREAK: ignore, SIGHUP: ignore };
}

/** The same rules as `exec` follows for its own child. */
function relaySignals(relay) {
  // A terminal already sends Ctrl-C to the whole process group.
  const interrupt = isatty(0) ? () => {} : relay;
  return { SIGTERM: relay, SIGHUP: relay, SIGINT: interrupt };
}

/** Ends as the binary ended, so the caller sees the same code or signal. */
function finish(code, signal) {
  if (signal === null) {
    process.exitCode = code;
    return;
  }
  process.exitCode = SIGNAL_EXIT_BASE + constants.signals[signal];
  if (SIGNALS_NODE_HANDLES.includes(signal)) {
    restoreDefaultAction(signal);
  }
  process.kill(process.pid, signal);
}

/** Removing the last listener also removes the handling Node.js set up itself. */
function restoreDefaultAction(signal) {
  const listener = () => {};
  process.on(signal, listener);
  process.removeListener(signal, listener);
}

function fail(problem, steps) {
  const lines = steps.map((step) => `  ${step}`).join('\n');
  process.stderr.write(`\n\u{1F4A5} GAME OVER: ${problem}\n\n${lines}\n\n`);
  process.exitCode = 1;
}
