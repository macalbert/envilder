import 'reflect-metadata';
import { execSync, spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import {
  existsSync,
  readdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { mkdtemp, rm, unlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  DeleteParameterCommand,
  GetParameterCommand,
  PutParameterCommand,
  SSMClient,
} from '@aws-sdk/client-ssm';
import type { SecretClient } from '@azure/keyvault-secrets';
import { glob } from 'glob';
import pc from 'picocolors';
import {
  afterAll,
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  onTestFinished,
} from 'vitest';
import { prependGlobalBinDirToPath } from '../scripts/pnpm-global-bin-dir';
import { Startup } from '../src/envilder/apps/cli/Startup';
import { DispatchActionCommand } from '../src/envilder/core/application/dispatch/DispatchActionCommand';
import type { DispatchActionCommandHandler } from '../src/envilder/core/application/dispatch/DispatchActionCommandHandler';
import { TYPES } from '../src/envilder/core/types';
import { LocalStackAzureContainer } from '../tests/support/LocalStackAzureContainer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const rootDir = join(__dirname, '..');
const ssmClient = new SSMClient({});

// LocalStack for Azure (Azure Key Vault test double)
const AZURE_TEST_TIMEOUT_MS = 30_000;

describe('Envilder (E2E)', () => {
  // Unique ID per test run prevents race conditions between concurrent CI runs
  const runId = randomUUID().slice(0, 8);
  const ssmPrefix = `/Test/${runId}`;

  const envilder = 'envilder';
  let tempDir: string;
  let envFilePath: string;
  let mapFilePath: string;
  let mapFileWithConfigPath: string;
  const singleSsmPath = `${ssmPrefix}/SingleVariable`;

  beforeAll(async () => {
    prependGlobalBinDirToPath(process.env);

    tempDir = await mkdtemp(join(tmpdir(), `envilder-e2e-${runId}-`));
    envFilePath = join(tempDir, 'cli-validation.env');
    mapFilePath = join(tempDir, `envilder-${runId}.json`);
    mapFileWithConfigPath = join(tempDir, `envilder-aws-${runId}.json`);

    await Promise.all([
      writeFile(
        mapFilePath,
        JSON.stringify({ TOKEN_SECRET: `${ssmPrefix}/Token` }, null, 2),
      ),
      writeFile(
        mapFileWithConfigPath,
        JSON.stringify(
          {
            $config: { provider: 'aws' },
            TOKEN_SECRET: `${ssmPrefix}/Token`,
          },
          null,
          2,
        ),
      ),
    ]);

    await cleanUpSystem();
    execSync('pnpm build', { cwd: rootDir, stdio: 'inherit' });
    execSync('pnpm exec tsx scripts/pack-and-install.ts', {
      cwd: rootDir,
      stdio: 'inherit',
    });
  }, 60_000);

  beforeEach(async () => {
    await cleanUpSsm(mapFilePath, singleSsmPath);
    await cleanUpSsm(mapFileWithConfigPath);
    if (existsSync(envFilePath)) {
      await unlink(envFilePath);
    }
  }, 60_000);

  afterEach(async () => {
    await cleanUpSsm(mapFilePath, singleSsmPath);
    await cleanUpSsm(mapFileWithConfigPath);
  }, 60_000);

  afterAll(async () => {
    await cleanUpSystem();
    if (tempDir) {
      await rm(tempDir, { recursive: true, force: true });
    }
  }, 60_000);

  it('Should_PrintCorrectVersion_When_VersionFlagIsProvided', async () => {
    // Arrange
    const params = ['--version'];
    const pkg = JSON.parse(readFileSync(join(rootDir, 'package.json'), 'utf8'));
    const expectedVersion = pkg.version;

    // Act
    const actual = await runCommand(envilder, params);

    // Assert
    expect(actual.code).toBe(0);
    expect(actual.output.trim()).toBe(expectedVersion);
  });

  it('Should_PrintHelpWithExpectedOptions_When_HelpFlagIsProvided', async () => {
    // Arrange
    const params = ['--help'];

    // Act
    const actual = await runCommand(envilder, params);

    // Assert
    expect(actual.code).toBe(0);
    expect(actual.output).toContain('--map');
    expect(actual.output).toContain('--envfile');
    expect(actual.output).toContain('--no-map-update');
  });

  it('Should_GenerateEnvironmentFile_When_ValidArgumentsAreProvided', async () => {
    // Arrange
    const params = ['--map', mapFilePath, '--envfile', envFilePath];

    const ssmParams = readMappings(mapFilePath);

    for (const [key, ssmPath] of Object.entries(ssmParams)) {
      const testValue = `test-value-for-${key}`;
      await SetParameterSsm(ssmPath, testValue);
    }

    // Act
    const actual = await runCommand(envilder, params);

    // Assert
    expect(actual.code).toBe(0);
    expect(existsSync(envFilePath)).toBe(true);

    for (const [key, ssmPath] of Object.entries(ssmParams)) {
      const envFileValue = GetSecretFromKey(envFilePath, key);
      const ssmValue = await GetParameterSsm(ssmPath);
      expect(envFileValue).toBe(ssmValue);
    }
  });

  it('Should_GenerateEnvironmentFile_When_MapFileContainsConfig', async () => {
    // Arrange
    const params = ['--map', mapFileWithConfigPath, '--envfile', envFilePath];

    const ssmParams = readMappings(mapFileWithConfigPath);

    for (const [key, ssmPath] of Object.entries(ssmParams)) {
      const testValue = `test-value-for-${key}`;
      await SetParameterSsm(ssmPath, testValue);
    }

    // Act
    const actual = await runCommand(envilder, params);

    // Assert
    expect(actual.code).toBe(0);
    expect(existsSync(envFilePath)).toBe(true);

    for (const [key, ssmPath] of Object.entries(ssmParams)) {
      const envFileValue = GetSecretFromKey(envFilePath, key);
      const ssmValue = await GetParameterSsm(ssmPath);
      expect(envFileValue).toBe(ssmValue);
    }
  });

  it('Should_FailWithInvalidArguments_When_InvalidArgumentsAreProvided', async () => {
    // Arrange
    const params = ['--invalid'];

    // Act
    const actual = await runCommand(envilder, params);

    // Assert
    expect(actual.code).not.toBe(0);
    expect(actual.output).toContain('error');
  });

  it('Should_RejectMapFile_When_KeyShadowsObjectPrototype', async () => {
    // Arrange: raw JSON so `__proto__` is an own key, as JSON.parse yields it.
    const protoMapPath = join(tempDir, `envilder-proto-${runId}.json`);
    const protoEnvPath = join(tempDir, `proto-${runId}.env`);
    await writeFile(protoMapPath, `{"__proto__":"${ssmPrefix}/Proto"}`);
    const params = ['--map', protoMapPath, '--envfile', protoEnvPath];

    // Act
    const actual = await runCommand(envilder, params);

    // Assert
    expect(actual.code).not.toBe(0);
    expect(actual.output).toContain(
      'Unsupported environment variable name "__proto__"',
    );
    expect(existsSync(protoEnvPath)).toBe(false);
  });

  it('Should_AcceptMapFile_When_ValidatingAValidMapOffline', async () => {
    // Arrange
    const params = ['validate', '--offline', '--map', mapFileWithConfigPath];

    // Act
    const actual = await runCommand(envilder, params);

    // Assert
    expect(actual.code).toBe(0);
    expect(actual.output).toContain('Map file valid');
  });

  it('Should_ReportEveryProblem_When_ValidatingAnInvalidMapOffline', async () => {
    // Arrange
    const invalidMapPath = join(tempDir, `envilder-invalid-${runId}.json`);
    await writeFile(
      invalidMapPath,
      JSON.stringify({ $config: { provider: 'azure' }, TOKEN_SECRET: 1 }),
    );
    const params = ['validate', '--offline', '--map', invalidMapPath];

    // Act
    const actual = await runCommand(envilder, params);

    // Assert
    expect(actual.code).toBe(1);
    expect(actual.output).toContain(
      'TOKEN_SECRET must map to a string secret path, not a number.',
    );
    expect(actual.output).toContain(
      'vaultUrl is required when using Azure provider.',
    );
  });

  it('Should_ShowErrorMessage_When_NoMapFlagAndEnvilderJsonAbsent', async () => {
    // Arrange
    const emptyDir = await mkdtemp(
      join(tmpdir(), `envilder-e2e-empty-${runId}-`),
    );
    onTestFinished(() => rm(emptyDir, { recursive: true, force: true }));
    const params: string[] = [];

    // Act
    const actual = await runCommand(envilder, params, { cwd: emptyDir });

    // Assert
    expect(actual.code).not.toBe(0);
    expect(actual.output).toContain(
      'No map file found. Provide --map or create envilder.json in the current directory.',
    );
  });

  it('Should_GenerateEnvFile_When_NoArgumentsProvidedAndEnvilderJsonExists', async () => {
    // Arrange
    const zeroConfigDir = await mkdtemp(
      join(tmpdir(), `envilder-e2e-zero-${runId}-`),
    );
    onTestFinished(() => rm(zeroConfigDir, { recursive: true, force: true }));
    const defaultMapPath = join(zeroConfigDir, 'envilder.json');
    const defaultEnvPath = join(zeroConfigDir, '.env');
    const expected = 'zero-config-value-for-TOKEN_SECRET';

    const ssmParams = readMappings(mapFilePath);
    await writeFile(
      defaultMapPath,
      JSON.stringify({ TOKEN_SECRET: `${ssmPrefix}/Token` }, null, 2),
    );

    for (const ssmPath of Object.values(ssmParams)) {
      await SetParameterSsm(ssmPath, expected);
    }

    // Act
    const actual = await runCommand(envilder, [], { cwd: zeroConfigDir });

    // Assert
    expect(actual.code).toBe(0);
    expect(existsSync(defaultEnvPath)).toBe(true);
    expect(readFileSync(defaultEnvPath, 'utf8')).toContain(
      `TOKEN_SECRET=${expected}`,
    );
  });

  it('Should_PushEnvFileToSSM_When_PushFlagIsUsed', async () => {
    // Arrange
    const ssmParams = readMappings(mapFilePath);
    const envContent = Object.keys(ssmParams)
      .map((key) => `${key}=push-test-${key}`)
      .join('\n');
    writeFileSync(envFilePath, envContent, 'utf8');

    const params = ['--push', '--envfile', envFilePath, '--map', mapFilePath];

    // Act
    const actual = await runCommand(envilder, params);

    // Assert
    expect(actual.code).toBe(0);
    for (const [key, ssmPath] of Object.entries(ssmParams)) {
      const expectedValue = GetSecretFromKey(envFilePath, key);
      const ssmValue = await GetParameterSsm(ssmPath);
      expect(ssmValue).toBe(expectedValue);
    }
  });

  it('Should_PushEnvFileToSSM_When_MapFileContainsConfig', async () => {
    // Arrange
    const ssmParams = readMappings(mapFileWithConfigPath);
    const envContent = Object.keys(ssmParams)
      .map((key) => `${key}=push-test-${key}`)
      .join('\n');
    writeFileSync(envFilePath, envContent, 'utf8');

    const params = [
      '--push',
      '--envfile',
      envFilePath,
      '--map',
      mapFileWithConfigPath,
    ];

    // Act
    const actual = await runCommand(envilder, params);

    // Assert
    expect(actual.code).toBe(0);
    for (const [key, ssmPath] of Object.entries(ssmParams)) {
      const expectedValue = GetSecretFromKey(envFilePath, key);
      const ssmValue = await GetParameterSsm(ssmPath);
      expect(ssmValue).toBe(expectedValue);
    }
  });

  it('Should_PushSingle_When_KeyValueAndSsmPathProvided', async () => {
    // Arrange
    const key = 'SINGLE_VARIABLE';
    const value = 'single-value-test';
    const isolatedDir = await mkdtemp(
      join(tmpdir(), `envilder-e2e-single-${runId}-`),
    );
    onTestFinished(() => rm(isolatedDir, { recursive: true, force: true }));

    const params = [
      '--key',
      key,
      '--value',
      value,
      '--secret-path',
      singleSsmPath,
    ];

    // Act
    const actual = await runCommand(envilder, params, { cwd: isolatedDir });

    // Assert
    expect(actual.code).toBe(0);
    const ssmValue = await GetParameterSsm(singleSsmPath);
    expect(ssmValue).toBe(value);
  });

  it('Should_CreateEnvilderJson_When_PushSingleRunsWithoutMapFile', async () => {
    // Arrange
    const key = 'SINGLE_VARIABLE';
    const isolatedDir = await mkdtemp(
      join(tmpdir(), `envilder-e2e-single-map-${runId}-`),
    );
    onTestFinished(() => rm(isolatedDir, { recursive: true, force: true }));
    const params = [
      '--key',
      key,
      '--value',
      'single-value-test',
      '--secret-path',
      singleSsmPath,
    ];

    // Act
    const actual = await runCommand(envilder, params, { cwd: isolatedDir });

    // Assert
    expect(actual.code).toBe(0);
    expect(actual.output).toContain('Created envilder.json');
    expect(
      JSON.parse(readFileSync(join(isolatedDir, 'envilder.json'), 'utf8')),
    ).toEqual({
      [key]: singleSsmPath,
    });
  });

  it('Should_NotCreateMapFile_When_PushSingleUsesNoMapUpdate', async () => {
    // Arrange
    const isolatedDir = await mkdtemp(
      join(tmpdir(), `envilder-e2e-single-no-map-${runId}-`),
    );
    onTestFinished(() => rm(isolatedDir, { recursive: true, force: true }));
    const params = [
      '--key',
      'SINGLE_VARIABLE',
      '--value',
      'single-value-test',
      '--secret-path',
      singleSsmPath,
      '--no-map-update',
    ];

    // Act
    const actual = await runCommand(envilder, params, { cwd: isolatedDir });

    // Assert
    expect(actual.code).toBe(0);
    expect(existsSync(join(isolatedDir, 'envilder.json'))).toBe(false);
    expect(await GetParameterSsm(singleSsmPath)).toBe('single-value-test');
  });

  it('Should_AppendToExistingMapFile_When_PushSingleTargetsSameProvider', async () => {
    // Arrange
    const key = 'SINGLE_VARIABLE';
    const isolatedDir = await mkdtemp(
      join(tmpdir(), `envilder-e2e-single-append-${runId}-`),
    );
    onTestFinished(() => rm(isolatedDir, { recursive: true, force: true }));
    const mapPath = join(isolatedDir, 'envilder.json');
    writeFileSync(mapPath, '{\n    "OTHER_VARIABLE": "/other/path"\n}\n');
    const params = [
      '--key',
      key,
      '--value',
      'single-value-test',
      '--secret-path',
      singleSsmPath,
    ];

    // Act
    const actual = await runCommand(envilder, params, { cwd: isolatedDir });

    // Assert
    expect(actual.code).toBe(0);
    expect(readFileSync(mapPath, 'utf8')).toBe(
      `{\n    "OTHER_VARIABLE": "/other/path",\n    "${key}": "${singleSsmPath}"\n}\n`,
    );
  });

  it('Should_SuccessfullyPushAllVariables_When_AllParametersAreValid', async () => {
    // Arrange
    const ssmParams = readMappings(mapFilePath);
    const envContent = Object.keys(ssmParams)
      .map((key) => `${key}=push-test-${key}`)
      .join('\n');
    writeFileSync(envFilePath, envContent, 'utf8');

    const params = ['--push', '--envfile', envFilePath, '--map', mapFilePath];

    // Act
    const actual = await runCommand(envilder, params);

    // Assert
    expect(actual.code).toBe(0);
    expect(actual.output).toContain(
      'Successfully pushed environment variables',
    );
    expect(actual.output).not.toContain('Failed to push environment file');
    expect(actual.output).not.toContain('Unknown');

    for (const [key, ssmPath] of Object.entries(ssmParams)) {
      const expectedValue = GetSecretFromKey(envFilePath, key);
      const ssmValue = await GetParameterSsm(ssmPath);
      expect(ssmValue).toBe(expectedValue);
    }
  });

  it('Should_StartNodeChildWithResolvedSecretAndPropagateExitCode_When_ExecModeIsUsed', async () => {
    // Arrange
    const execDir = await mkdtemp(
      join(tmpdir(), `envilder-e2e-exec-${runId}-`),
    );
    onTestFinished(() => rm(execDir, { recursive: true, force: true }));
    const existingEnvPath = join(execDir, '.env');
    const existingEnvContent = 'TOKEN_SECRET=old\n';
    await writeFile(existingEnvPath, existingEnvContent);
    const existingEnvMtime = statSync(existingEnvPath).mtimeMs;
    const filesBefore = readdirSync(execDir).sort();
    const expected = `exec-value-${runId}`;
    for (const ssmPath of Object.values(readMappings(mapFilePath))) {
      await SetParameterSsm(ssmPath, expected);
    }
    const childScript =
      "\"process.stdout.write('CHILD_TOKEN='+process.env.TOKEN_SECRET+'|');process.exit(3)\"";
    const params = [
      'exec',
      '--map',
      mapFilePath,
      '--',
      'node',
      '-e',
      childScript,
    ];

    // Act
    const actual = await runCommand(envilder, params, { cwd: execDir });

    // Assert
    expect(actual.code).toBe(3);
    expect(actual.output).toContain(`CHILD_TOKEN=${expected}|`);
    expect(readFileSync(existingEnvPath, 'utf8')).toBe(existingEnvContent);
    expect(statSync(existingEnvPath).mtimeMs).toBe(existingEnvMtime);
    expect(readdirSync(execDir).sort()).toEqual(filesBefore);
  });

  describe('Azure Key Vault', { timeout: AZURE_TEST_TIMEOUT_MS }, () => {
    let localStackAzure: LocalStackAzureContainer;
    let azureVaultUrl: string;
    let azureSecretClient: SecretClient;
    let azureMapFilePath: string;
    let azureEnvFilePath: string;
    let noUrlMapPath: string;

    beforeAll(async () => {
      azureMapFilePath = join(tempDir, 'envilder-azure.json');
      azureEnvFilePath = join(tempDir, 'azure-validation.env');
      noUrlMapPath = join(tempDir, 'envilder-azure-no-url.json');
      localStackAzure = await new LocalStackAzureContainer().start();
      azureVaultUrl = localStackAzure.getVaultUrl();
      azureSecretClient = localStackAzure.createSecretClient();

      // Write dynamic map file with container's vault URL
      writeFileSync(
        azureMapFilePath,
        JSON.stringify(
          {
            $config: {
              provider: 'azure',
              vaultUrl: azureVaultUrl,
            },
            VAULT_SECRET: 'test-secret',
          },
          null,
          2,
        ),
      );
    }, 240_000);

    afterAll(async () => {
      await localStackAzure?.stop();
      if (azureMapFilePath && existsSync(azureMapFilePath)) {
        await unlink(azureMapFilePath);
      }
      if (azureEnvFilePath && existsSync(azureEnvFilePath)) {
        await unlink(azureEnvFilePath);
      }
      if (noUrlMapPath && existsSync(noUrlMapPath)) {
        await unlink(noUrlMapPath);
      }
    }, 60_000);

    beforeEach(async () => {
      if (existsSync(azureEnvFilePath)) {
        await unlink(azureEnvFilePath);
      }
      if (existsSync(noUrlMapPath)) {
        await unlink(noUrlMapPath);
      }
    });

    it('Should_PullFromAzureKeyVault_When_MapFileContainsAzureConfig', async () => {
      // Arrange
      await azureSecretClient.setSecret('test-secret', 'azure-secret-value');
      const config = { provider: 'azure', vaultUrl: azureVaultUrl };

      // Act — invoke production code directly
      const container = Startup.build()
        .configureServices()
        .configureInfrastructure(config)
        .create();
      const handler = container.get<DispatchActionCommandHandler>(
        TYPES.DispatchActionCommandHandler,
      );
      const command = DispatchActionCommand.fromCliOptions({
        map: azureMapFilePath,
        envfile: azureEnvFilePath,
      });
      await handler.handleCommand(command);

      // Assert
      expect(existsSync(azureEnvFilePath)).toBe(true);
      const envValue = GetSecretFromKey(azureEnvFilePath, 'VAULT_SECRET');
      expect(envValue).toBe('azure-secret-value');
    });

    it('Should_PullFromAzureKeyVault_When_VaultUrlProvidedViaConfig', async () => {
      // Arrange
      await azureSecretClient.setSecret('test-secret', 'config-override-value');
      writeFileSync(
        noUrlMapPath,
        JSON.stringify(
          {
            $config: { provider: 'azure' },
            VAULT_SECRET: 'test-secret',
          },
          null,
          2,
        ),
      );
      const config = { provider: 'azure', vaultUrl: azureVaultUrl };

      // Act — invoke production code directly
      const container = Startup.build()
        .configureServices()
        .configureInfrastructure(config)
        .create();
      const handler = container.get<DispatchActionCommandHandler>(
        TYPES.DispatchActionCommandHandler,
      );
      const command = DispatchActionCommand.fromCliOptions({
        map: noUrlMapPath,
        envfile: azureEnvFilePath,
      });
      await handler.handleCommand(command);

      // Assert
      expect(existsSync(azureEnvFilePath)).toBe(true);
      const envValue = GetSecretFromKey(azureEnvFilePath, 'VAULT_SECRET');
      expect(envValue).toBe('config-override-value');
    });

    it('Should_PushEnvFileToAzureKeyVault_When_PushFlagWithAzureProvider', async () => {
      // Arrange
      writeFileSync(azureEnvFilePath, 'VAULT_SECRET=push-azure-value', 'utf8');
      const config = { provider: 'azure', vaultUrl: azureVaultUrl };

      // Act
      const container = Startup.build()
        .configureServices()
        .configureInfrastructure(config)
        .create();
      const handler = container.get<DispatchActionCommandHandler>(
        TYPES.DispatchActionCommandHandler,
      );
      const command = DispatchActionCommand.fromCliOptions({
        map: azureMapFilePath,
        envfile: azureEnvFilePath,
        push: true,
      });
      await handler.handleCommand(command);

      // Assert
      const secret = await azureSecretClient.getSecret('test-secret');
      expect(secret.value).toBe('push-azure-value');
    });

    it('Should_PushSingleToAzureKeyVault_When_KeyValueAndPathProvided', async () => {
      // Arrange
      const config = { provider: 'azure', vaultUrl: azureVaultUrl };

      // Act
      const container = Startup.build()
        .configureServices()
        .configureInfrastructure(config)
        .create();
      const handler = container.get<DispatchActionCommandHandler>(
        TYPES.DispatchActionCommandHandler,
      );
      const command = DispatchActionCommand.fromCliOptions({
        key: 'SINGLE_VAR',
        value: 'single-azure-value',
        secretPath: 'single-azure-test',
      });
      await handler.handleCommand(command);

      // Assert
      const secret = await azureSecretClient.getSecret('single-azure-test');
      expect(secret.value).toBe('single-azure-value');
    });

    it('Should_CreateMapFileWithAzureConfig_When_PushSingleHasMapOption', async () => {
      // Arrange
      const isolatedDir = await mkdtemp(
        join(tmpdir(), `envilder-e2e-azure-single-map-${runId}-`),
      );
      onTestFinished(() => rm(isolatedDir, { recursive: true, force: true }));
      const mapPath = join(isolatedDir, 'envilder.json');
      const config = { provider: 'azure', vaultUrl: azureVaultUrl };
      const container = Startup.build()
        .configureServices()
        .configureInfrastructure(config)
        .create();
      const handler = container.get<DispatchActionCommandHandler>(
        TYPES.DispatchActionCommandHandler,
      );
      const command = DispatchActionCommand.fromCliOptions({
        key: 'SINGLE_VAR',
        value: 'single-azure-map-value',
        secretPath: 'single-azure-map-test',
        map: mapPath,
        mapTarget: config,
      });

      // Act
      await handler.handleCommand(command);

      // Assert
      const secret = await azureSecretClient.getSecret('single-azure-map-test');
      expect(secret.value).toBe('single-azure-map-value');
      expect(JSON.parse(readFileSync(mapPath, 'utf8'))).toEqual({
        $config: config,
        SINGLE_VAR: 'single-azure-map-test',
      });
    });
  });
});

function runCommand(
  command: string,
  args: string[],
  options: { cwd?: string } = {},
): Promise<{ code: number; output: string }> {
  console.log(
    `${pc.bold(pc.bgCyan(pc.black(' [CLI TEST] INPUT ')))} ${pc.cyan(`${command} ${args.join(' ')}`)}`,
  );
  return new Promise((resolve) => {
    const proc = spawn(command, args, { shell: true, cwd: options.cwd });
    let output = '';
    proc.stdout.on('data', (data) => {
      output += data.toString();
    });
    proc.stderr.on('data', (data) => {
      output += data.toString();
    });
    proc.on('close', (code) => {
      console.log(
        `${pc.bold(pc.bgYellow(pc.black(' [CLI TEST] OUTPUT ')))} [exit code: ${code}]\n${pc.yellow(output.trim() ? output : '[no output]')}`,
      );
      resolve({ code: code ?? 0, output });
    });
  });
}

async function cleanUpSystem() {
  try {
    const libPath = join(rootDir, 'lib');
    await rm(libPath, { recursive: true, force: true });

    // Delete envilder-*.tgz files
    const tgzFiles = await glob('envilder-*.tgz', { cwd: rootDir });
    const tgzPaths = tgzFiles.map((f) => join(rootDir, f));

    for (const file of tgzPaths) {
      await unlink(file);
    }

    // Uninstall global package (still sync, as pnpm API is not available async)
    try {
      execSync('pnpm remove -g envilder', {
        stdio: 'pipe',
      });
    } catch {
      // Ignore errors if not installed
    }
  } catch {
    // Ignore errors if not installed
  }
}

function readMappings(mapPath: string): Record<string, string> {
  const raw = JSON.parse(readFileSync(mapPath, 'utf8'));
  return Object.fromEntries(
    Object.entries(raw).filter(([key]) => !key.startsWith('$')),
  ) as Record<string, string>;
}

async function cleanUpSsm(
  mapFilePath: string,
  singleSsmPath?: string,
): Promise<void> {
  // Clean up all parameters from the map file
  try {
    const ssmParams = readMappings(mapFilePath);
    for (const [, ssmPath] of Object.entries(ssmParams)) {
      await DeleteParameterSsm(ssmPath);
    }
  } catch (error) {
    if (isNodeError(error) && error.code === 'ENOENT') {
      console.log('Parameter map file not found:', mapFilePath);
    } else if (error instanceof SyntaxError) {
      console.error('Invalid JSON in parameter map file:', error.message);
    } else {
      console.error('Error reading parameter map file:', error);
    }
  }

  if (singleSsmPath) {
    await DeleteParameterSsm(singleSsmPath);
  }
}

async function GetParameterSsm(ssmPath: string): Promise<string> {
  const command = new GetParameterCommand({
    Name: ssmPath,
    WithDecryption: true,
  });
  const response = await ssmClient.send(command);
  const value = response.Parameter?.Value || '';
  console.log(`SSM Value for path ${ssmPath}: ${value}`);
  return value;
}

async function DeleteParameterSsm(ssmPath: string): Promise<void> {
  try {
    const command = new DeleteParameterCommand({
      Name: ssmPath,
    });
    await ssmClient.send(command);
    console.log(`Deleted SSM parameter at path ${ssmPath}`);
  } catch (error) {
    if (hasNameProperty(error) && error.name === 'ParameterNotFound') {
      console.log(`SSM parameter ${ssmPath} does not exist, nothing to delete`);
    } else {
      console.error(`Error deleting SSM parameter at path ${ssmPath}:`, error);
    }
  }
}

async function SetParameterSsm(ssmPath: string, value: string): Promise<void> {
  const command = new PutParameterCommand({
    Name: ssmPath,
    Value: value,
    Type: 'SecureString',
    Overwrite: true,
  });
  await ssmClient.send(command);
  console.log(`Set SSM parameter at path ${ssmPath} with value: ${value}`);
}

function isNodeError(error: unknown): error is NodeJS.ErrnoException {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    typeof (error as { code?: unknown }).code === 'string'
  );
}

function hasNameProperty(error: unknown): error is { name: string } {
  return (
    typeof error === 'object' &&
    error !== null &&
    'name' in error &&
    typeof (error as { name?: unknown }).name === 'string'
  );
}

function GetSecretFromKey(envFilePath: string, key: string): string {
  const envLine = readFileSync(envFilePath, 'utf8')
    .split('\n')
    .find((line) => line.startsWith(`${key}=`));
  const value = envLine ? envLine.substring(key.length + 1) : '';
  console.log(`Env File Value for key ${key}: ${value}`);
  return value;
}
