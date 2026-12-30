export type UnresolvedSecretDescription = {
  readonly maskedPath: string;
  readonly failureReason: string;
  readonly skippedNote: string;
};

export interface ISecretResolutionRules {
  describeUnresolved(secret: {
    readonly path: string;
    readonly reason: 'not-found' | 'empty';
  }): UnresolvedSecretDescription;

  findCaseCollisionProblem(
    names: readonly string[],
    platform: string,
  ): string | undefined;

  findUnsettableValueProblem(
    secrets: readonly { readonly envVar: string; readonly value: string }[],
  ): string | undefined;
}
