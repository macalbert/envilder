import { callRustCore } from './RustCore.js';

export function formatMaskCommand(value: string): string {
  return callRustCore<{ command: string }>('format_mask_command', { value })
    .command;
}

export function formatLogLine(message: string): string {
  return callRustCore<{ line: string }>('format_log_line', { message }).line;
}
