export type ChildEnvironment = {
  /** Complete environment for the child process. */
  env: Record<string, string>;
  /** Names of inherited variables replaced by a resolved one. */
  overridden: string[];
};
