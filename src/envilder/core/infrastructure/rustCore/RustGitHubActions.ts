import { callRustCore } from './RustCore.js';

/** The workflow command that hides a value in the logs from then on. */
export function formatMaskCommand(value: string): string {
  return callRustCore<{ command: string }>('format_mask_command', { value })
    .command;
}

/** One line the GitHub Actions runner cannot read as a workflow command. */
export function formatLogLine(message: string): string {
  return callRustCore<{ line: string }>('format_log_line', { message }).line;
}
