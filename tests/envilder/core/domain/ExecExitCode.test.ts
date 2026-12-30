import { describe, expect, it } from 'vitest';
import {
  EXEC_COMMAND_NOT_EXECUTABLE,
  EXEC_COMMAND_NOT_FOUND,
  EXEC_ENVILDER_FAILURE,
} from '../../../../src/envilder/core/domain/ExecExitCode';

describe('ExecExitCode', () => {
  it('Should_ExposeGnuEnvExitCodes_When_ExecModeReportsEnvilderOrSpawnFailures', () => {
    // Act
    const actual = [
      EXEC_ENVILDER_FAILURE,
      EXEC_COMMAND_NOT_EXECUTABLE,
      EXEC_COMMAND_NOT_FOUND,
    ];

    // Assert
    expect(actual).toEqual([125, 126, 127]);
  });
});
