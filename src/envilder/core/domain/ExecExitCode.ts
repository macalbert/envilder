/**
 * Exit codes used by exec mode. They follow GNU `env` and `docker run`, so a
 * caller can tell an Envilder failure apart from the child's own exit code.
 */
export const EXEC_ENVILDER_FAILURE = 125;
export const EXEC_COMMAND_NOT_EXECUTABLE = 126;
export const EXEC_COMMAND_NOT_FOUND = 127;
