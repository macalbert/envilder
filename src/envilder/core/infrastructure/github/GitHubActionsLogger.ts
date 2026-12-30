import type { ILogger } from '../../domain/ports/ILogger.js';
import { formatLogLine } from '../rustCore/RustGitHubActions.js';

/**
 * Logger for the GitHub Actions runner, which reads every output line as a
 * possible workflow command. Messages can carry input-derived text (file
 * names, secret references), so each one is written as a single inert line:
 * otherwise a value such as `x\n::stop-commands::t` would switch off command
 * processing before the `::add-mask::` registrations that follow.
 */
export class GitHubActionsLogger implements ILogger {
  constructor(private readonly inner: ILogger) {}

  info(message: string): void {
    this.inner.info(formatLogLine(message));
  }

  warn(message: string): void {
    this.inner.warn(formatLogLine(message));
  }

  error(message: string): void {
    this.inner.error(formatLogLine(message));
  }
}
