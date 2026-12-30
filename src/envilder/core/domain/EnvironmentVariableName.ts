import { InvalidArgumentError } from './errors/DomainErrors.js';
import type { IEnvironmentVariableNameValidator } from './ports/IEnvironmentVariableNameValidator.js';

/** A name the shared core has accepted. Only {@link parse} creates one. */
export class EnvironmentVariableName {
  private constructor(private readonly name: string) {}

  static parse(
    name: string,
    validator: IEnvironmentVariableNameValidator,
  ): EnvironmentVariableName {
    const violation = validator.findViolation(name);
    if (violation !== undefined) {
      throw new InvalidArgumentError(violation);
    }
    return new EnvironmentVariableName(name);
  }

  toString(): string {
    return this.name;
  }
}

/**
 * The key grammar every common `.env` reader shares. A valid name outside it
 * (one holding `/`) round-trips through envilder and `python-dotenv`, while
 * `dotenv` for Node.js skips the line and a POSIX shell cannot `source` it.
 */
const PORTABLE_ENV_FILE_NAME = /^[A-Za-z0-9_.-]+$/;

/** Whether every common `.env` reader loads a line with this valid name. */
export function isPortableEnvFileName(name: string): boolean {
  return PORTABLE_ENV_FILE_NAME.test(name);
}

/**
 * Builds the warning for valid names a `.env` file holds but not every reader
 * loads.
 */
export function nonPortableEnvFileNamesMessage(names: string[]): string {
  const quoted = names.map((name) => `"${name}"`).join(', ');
  return (
    `${quoted} contain "/": envilder writes and reads them back, but dotenv ` +
    'for Node.js skips those lines and a POSIX shell cannot source them. ' +
    'If your app reads the .env file with one of those, use "envilder exec" ' +
    'or rename them with "__" (Database__Password)'
  );
}
