import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ValidateEnvFileKeysCommand } from '../../../../../src/envilder/core/application/validateEnvFile/ValidateEnvFileKeysCommand';
import { ValidateEnvFileKeysCommandHandler } from '../../../../../src/envilder/core/application/validateEnvFile/ValidateEnvFileKeysCommandHandler';
import { EnvironmentFileError } from '../../../../../src/envilder/core/domain/errors/DomainErrors';
import type { IEnvFileComparer } from '../../../../../src/envilder/core/domain/ports/IEnvFileComparer';
import type { IVariableStore } from '../../../../../src/envilder/core/domain/ports/IVariableStore';

const MAP_PATH = 'envilder.json';
const ENV_PATH = '.env';

describe('ValidateEnvFileKeysCommandHandler', () => {
  let variableStore: IVariableStore;
  let envFileComparer: IEnvFileComparer;
  let sut: ValidateEnvFileKeysCommandHandler;

  beforeEach(() => {
    variableStore = {
      getMapping: vi.fn(),
      getParsedMapping: vi.fn(),
      getEnvironment: vi.fn(),
      readEnvironmentEntries: vi.fn(),
      saveEnvironment: vi.fn(),
      readMapFileContent: vi.fn(),
      writeMapFileContent: vi.fn(),
      restoreMapFile: vi.fn(),
    };
    envFileComparer = {
      compareKeys: vi.fn(),
      compareValues: vi.fn(),
      summarizeKeyFailures: vi.fn(),
      summarizeValueFailures: vi.fn(),
    };
    sut = new ValidateEnvFileKeysCommandHandler(variableStore, envFileComparer);
  });

  it('Should_CompareDeclaredVariablesWithEnvFileEntries_When_BothFilesExist', async () => {
    // Arrange
    const entries = [
      { key: 'DB_URL', value: 'local' },
      { key: 'DEBUG', value: 'true' },
    ];
    vi.mocked(variableStore.getMapping).mockResolvedValue({
      DB_URL: '/app/db-url',
      API_KEY: '/app/api-key',
    });
    vi.mocked(variableStore.readEnvironmentEntries).mockResolvedValue(entries);

    // Act
    await sut.handle(ValidateEnvFileKeysCommand.create(MAP_PATH, ENV_PATH));

    // Assert
    expect(envFileComparer.compareKeys).toHaveBeenCalledWith(
      ['DB_URL', 'API_KEY'],
      entries,
    );
  });

  it('Should_ReturnTheComparison_When_KeysAreCompared', async () => {
    // Arrange
    const comparison = {
      present: ['DB_URL'],
      missing: ['API_KEY'],
      undeclared: ['DEBUG'],
      duplicates: [{ key: 'DEBUG', count: 2 }],
    };
    vi.mocked(variableStore.getMapping).mockResolvedValue({
      DB_URL: '/app/db-url',
    });
    vi.mocked(variableStore.readEnvironmentEntries).mockResolvedValue([]);
    vi.mocked(envFileComparer.compareKeys).mockReturnValue(comparison);

    // Act
    const actual = await sut.handle(
      ValidateEnvFileKeysCommand.create(MAP_PATH, ENV_PATH),
    );

    // Assert
    expect(actual).toEqual(comparison);
  });

  it('Should_ThrowEnvFileNotFound_When_EnvFileDoesNotExist', async () => {
    // Arrange
    vi.mocked(variableStore.getMapping).mockResolvedValue({ A: '/a' });
    vi.mocked(variableStore.readEnvironmentEntries).mockResolvedValue(null);

    // Act
    const action = sut.handle(
      ValidateEnvFileKeysCommand.create(MAP_PATH, './missing.env'),
    );

    // Assert
    await expect(action).rejects.toThrow(
      new EnvironmentFileError('Env file not found: ./missing.env'),
    );
  });
});
