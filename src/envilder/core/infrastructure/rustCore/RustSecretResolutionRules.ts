import type {
  ISecretResolutionRules,
  UnresolvedSecretDescription,
} from '../../domain/ports/ISecretResolutionRules.js';
import { callRustCore, callRustCoreWithExactText } from './RustCore.js';

export class RustSecretResolutionRules implements ISecretResolutionRules {
  describeUnresolved({
    path,
    reason,
  }: {
    readonly path: string;
    readonly reason: 'not-found' | 'empty';
  }): UnresolvedSecretDescription {
    return callRustCoreWithExactText('describe_unresolved_secret', {
      path,
      reason,
    });
  }

  findCaseCollisionProblem(
    names: readonly string[],
    platform: string,
  ): string | undefined {
    return callRustCore<{ problem?: string }>('find_case_collisions', {
      names,
      platform,
    }).problem;
  }

  findUnsettableValueProblem(
    secrets: readonly { readonly envVar: string; readonly value: string }[],
  ): string | undefined {
    return callRustCore<{ problem?: string }>('find_unsettable_value', {
      variables: secrets.map(({ envVar, value }) => ({ name: envVar, value })),
    }).problem;
  }
}
