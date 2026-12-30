import type { ChildEnvironment } from '../ChildEnvironment.js';
import type { ProcessExit } from './IProcessRunner.js';

export interface IChildProcessRules {
  /**
   * The inherited environment plus the resolved secrets, where the map file
   * wins on conflicts. Windows names are case-insensitive. Values are copied
   * as they are.
   */
  composeEnvironment(
    inherited: Readonly<Record<string, string | undefined>>,
    resolved: Readonly<Record<string, string>>,
    platform: string,
  ): ChildEnvironment;

  /** The child's own exit code, or `128 + n` when signal `n` killed it. */
  exitCode(
    exit: ProcessExit,
    signalNumber: (signal: NodeJS.Signals) => number,
  ): number;
}
