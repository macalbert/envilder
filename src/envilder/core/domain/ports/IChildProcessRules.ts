import type { ChildEnvironment } from '../ChildEnvironment.js';
import type { ProcessExit } from './IProcessRunner.js';

export interface IChildProcessRules {
  composeEnvironment(
    inherited: Readonly<Record<string, string | undefined>>,
    resolved: Readonly<Record<string, string>>,
    platform: string,
  ): ChildEnvironment;

  exitCode(
    exit: ProcessExit,
    signalNumber: (signal: NodeJS.Signals) => number,
  ): number;
}
