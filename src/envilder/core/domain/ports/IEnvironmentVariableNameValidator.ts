export interface IEnvironmentVariableNameValidator {
  /** The message that rejects the name, or `undefined` when it is valid. */
  findViolation(name: string): string | undefined;
}
