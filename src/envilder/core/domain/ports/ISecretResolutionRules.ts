export type UnresolvedSecretDescription = {
  readonly maskedPath: string;
  /** The reason listed when the run fails because of this secret. */
  readonly failureReason: string;
  /** The line shown when the run goes on without this secret. */
  readonly skippedNote: string;
};

export interface ISecretResolutionRules {
  describeUnresolved(secret: {
    readonly path: string;
    readonly reason: 'not-found' | 'empty';
  }): UnresolvedSecretDescription;

  /** Why these names cannot be told apart on this platform, if they cannot. */
  findCaseCollisionProblem(
    names: readonly string[],
    platform: string,
  ): string | undefined;

  /** Why one of these values cannot be an environment variable, if any. */
  findUnsettableValueProblem(
    secrets: readonly { readonly envVar: string; readonly value: string }[],
  ): string | undefined;
}
