export type SecretPushPlan = {
  /** Variables absent from the env file, up to the conflict if there is one. */
  readonly warnings: readonly string[];
  /** Why nothing can be pushed: one path would get two different values. */
  readonly conflict?: string;
  /** One entry per secret path, with the variables that map to it. */
  readonly secrets: readonly {
    readonly path: string;
    readonly variables: readonly string[];
  }[];
};

export interface ISecretPushPlanner {
  plan(
    mappings: Readonly<Record<string, string>>,
    variables: Readonly<Record<string, string>>,
  ): SecretPushPlan;
}
