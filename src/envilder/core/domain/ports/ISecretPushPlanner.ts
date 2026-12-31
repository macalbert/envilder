export type SecretPushPlan = {
  readonly warnings: readonly string[];
  readonly conflict?: string;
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
