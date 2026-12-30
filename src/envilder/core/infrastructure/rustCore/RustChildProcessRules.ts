import type { ChildEnvironment } from '../../domain/ChildEnvironment.js';
import type { IChildProcessRules } from '../../domain/ports/IChildProcessRules.js';
import type { ProcessExit } from '../../domain/ports/IProcessRunner.js';
import { callRustCore } from './RustCore.js';

export class RustChildProcessRules implements IChildProcessRules {
  composeEnvironment(
    inherited: Readonly<Record<string, string | undefined>>,
    resolved: Readonly<Record<string, string>>,
    platform: string,
  ): ChildEnvironment {
    const defined = Object.entries(inherited).filter(
      (entry): entry is [string, string] => entry[1] !== undefined,
    );
    // Only the names cross: no value takes part in the decision.
    const { overridden } = callRustCore<{ overridden: string[] }>(
      'find_overridden_variables',
      {
        inheritedNames: defined.map(([name]) => name),
        resolvedNames: Object.keys(resolved),
        platform,
      },
    );

    const replaced = new Set(overridden);
    // Null prototype: an inherited variable named `__proto__` must stay an own
    // property instead of going through the Object.prototype setter.
    const env: Record<string, string> = Object.create(null);
    for (const [name, value] of defined) {
      if (replaced.has(name)) {
        continue;
      }
      env[name] = value;
    }
    for (const [name, value] of Object.entries(resolved)) {
      env[name] = value;
    }

    return { env, overridden };
  }

  exitCode(
    { code, signal }: ProcessExit,
    signalNumber: (signal: NodeJS.Signals) => number,
  ): number {
    const killedBy = code === null && signal !== null ? signal : undefined;
    return callRustCore<{ exitCode: number }>('resolve_child_exit_code', {
      code,
      signalNumber: killedBy && signalNumber(killedBy),
    }).exitCode;
  }
}
