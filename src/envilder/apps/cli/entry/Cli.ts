import 'reflect-metadata';
import { existsSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Command, CommanderError, Option } from 'commander';
import type { Container } from 'inversify';
import pc from 'picocolors';
import { DispatchActionCommand } from '../../../core/application/dispatch/DispatchActionCommand.js';
import type { DispatchActionCommandHandler } from '../../../core/application/dispatch/DispatchActionCommandHandler.js';
import {
  formatArgument,
  formatProgram,
} from '../../../core/application/execWithSecrets/CommandLineFormatter.js';
import { CompareEnvFileValuesCommand } from '../../../core/application/validateEnvFile/CompareEnvFileValuesCommand.js';
import type { CompareEnvFileValuesCommandHandler } from '../../../core/application/validateEnvFile/CompareEnvFileValuesCommandHandler.js';
import { ValidateEnvFileKeysCommand } from '../../../core/application/validateEnvFile/ValidateEnvFileKeysCommand.js';
import type { ValidateEnvFileKeysCommandHandler } from '../../../core/application/validateEnvFile/ValidateEnvFileKeysCommandHandler.js';
import { ValidateMapFileCommand } from '../../../core/application/validateMapFile/ValidateMapFileCommand.js';
import type { ValidateMapFileCommandHandler } from '../../../core/application/validateMapFile/ValidateMapFileCommandHandler.js';
import { ValidateRemoteKeysCommand } from '../../../core/application/validateRemoteKeys/ValidateRemoteKeysCommand.js';
import type { ValidateRemoteKeysCommandHandler } from '../../../core/application/validateRemoteKeys/ValidateRemoteKeysCommandHandler.js';
import type { CliOptions } from '../../../core/domain/CliOptions.js';
import type {
  EnvFileKeyComparison,
  EnvValueCheck,
} from '../../../core/domain/EnvFileComparison.js';
import {
  EXEC_COMMAND_NOT_EXECUTABLE,
  EXEC_COMMAND_NOT_FOUND,
  EXEC_ENVILDER_FAILURE,
} from '../../../core/domain/ExecExitCode.js';
import {
  CommandNotExecutableError,
  CommandNotFoundError,
  InvalidArgumentError,
} from '../../../core/domain/errors/DomainErrors.js';
import type { MapFileConfig } from '../../../core/domain/MapFileConfig.js';
import { OperationMode } from '../../../core/domain/OperationMode.js';
import type { ILogger } from '../../../core/domain/ports/ILogger.js';
import type { MapFileViolation } from '../../../core/domain/ports/IMapFileValidator.js';
import type { ISecretMasker } from '../../../core/domain/ports/ISecretMasker.js';
import type { RemoteKeyCheck } from '../../../core/domain/SecretExistence.js';
import { GitHubActionsLogger } from '../../../core/infrastructure/github/GitHubActionsLogger.js';
import { GitHubActionsSecretMasker } from '../../../core/infrastructure/github/GitHubActionsSecretMasker.js';
import { NoOpSecretMasker } from '../../../core/infrastructure/github/NoOpSecretMasker.js';
import { ConsoleLogger } from '../../../core/infrastructure/logger/ConsoleLogger.js';
import { StderrConsoleLogger } from '../../../core/infrastructure/logger/StderrConsoleLogger.js';
import { PackageVersionReader } from '../../../core/infrastructure/package/PackageVersionReader.js';
import { RustEnvFileComparer } from '../../../core/infrastructure/rustCore/RustEnvFileComparer.js';
import { RustMapFileUpdater } from '../../../core/infrastructure/rustCore/RustMapFileUpdater.js';
import {
  describeSecretExistenceStatus,
  summarizeFailures,
} from '../../../core/infrastructure/rustCore/RustSecretExistence.js';
import { readMapFileConfig } from '../../../core/infrastructure/variableStore/FileVariableStore.js';
import { TYPES } from '../../../core/types.js';
import { SUPPORTED_PROVIDERS } from '../../shared/ContainerConfiguration.js';
import { presentError } from '../errors/CliErrorPresenter.js';
import {
  type KnownOption,
  missingArgumentMessage,
  redactParseError,
} from '../errors/ParseErrorRedactor.js';
import { SilentExitError } from '../errors/SilentExitError.js';
import { askHiddenValue, canAskForValue } from '../prompt/HiddenValuePrompt.js';
import {
  createConfirm,
  createRunLogin,
  executeWithSsoRecovery,
  type RecoveryDeps,
} from '../recovery/SsoLoginRecovery.js';
import { Startup } from '../Startup.js';
import {
  toValidationJson,
  type ValidationResults,
} from '../validate/ValidationJsonReport.js';

const mapFileUpdater = new RustMapFileUpdater();
const envFileComparer = new RustEnvFileComparer();
const DEFAULT_MAP_FILE = 'envilder.json';
const DEFAULT_ENV_FILE = '.env';
const EXEC_USAGE = 'envilder exec [options] [--] <command> [args...]';

type ValidateOptions = {
  offline?: boolean;
  envfile?: string;
  format?: string;
  map?: string;
  profile?: string;
  provider?: string;
  vaultUrl?: string;
};

type ExecOptions = {
  map?: string;
  profile?: string;
  provider?: string;
  vaultUrl?: string;
  envfile?: string;
  push?: boolean;
  key?: string;
  value?: string;
  secretPath?: string;
  ssmPath?: string;
};

let serviceProvider: Container;

async function executeCommand(options: CliOptions): Promise<void> {
  const commandHandler = serviceProvider.get<DispatchActionCommandHandler>(
    TYPES.DispatchActionCommandHandler,
  );

  const command = DispatchActionCommand.fromCliOptions(options);
  await commandHandler.handleCommand(command);
}

export async function main() {
  const program = new Command();
  const version = await readPackageVersion();

  const banner = `
  ${pc.green('███████╗')}${pc.cyan('███╗   ██╗')}${pc.magenta('██╗   ██╗')}${pc.yellow('██╗')}${pc.red('██╗     ')}${pc.blue('██████╗ ')}${pc.green('███████╗')}${pc.cyan('██████╗ ')}
  ${pc.green('██╔════╝')}${pc.cyan('████╗  ██║')}${pc.magenta('██║   ██║')}${pc.yellow('██║')}${pc.red('██║     ')}${pc.blue('██╔══██╗')}${pc.green('██╔════╝')}${pc.cyan('██╔══██╗')}
  ${pc.green('█████╗  ')}${pc.cyan('██╔██╗ ██║')}${pc.magenta('██║   ██║')}${pc.yellow('██║')}${pc.red('██║     ')}${pc.blue('██║  ██║')}${pc.green('█████╗  ')}${pc.cyan('██████╔╝')}
  ${pc.green('██╔══╝  ')}${pc.cyan('██║╚██╗██║')}${pc.magenta('╚██╗ ██╔╝')}${pc.yellow('██║')}${pc.red('██║     ')}${pc.blue('██║  ██║')}${pc.green('██╔══╝  ')}${pc.cyan('██╔══██╗')}
  ${pc.green('███████╗')}${pc.cyan('██║ ╚████║')}${pc.magenta(' ╚████╔╝ ')}${pc.yellow('██║')}${pc.red('███████╗')}${pc.blue('██████╔╝')}${pc.green('███████╗')}${pc.cyan('██║  ██║')}
  ${pc.green('╚══════╝')}${pc.cyan('╚═╝  ╚═══╝')}${pc.magenta('  ╚═══╝  ')}${pc.yellow('╚═╝')}${pc.red('╚══════╝')}${pc.blue('╚═════╝ ')}${pc.green('╚══════╝')}${pc.cyan('╚═╝  ╚═╝')}
  ${pc.dim('Your secrets, one command away')}          ${pc.dim('aws & azure')}

  ${pc.yellow('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')}
  ${pc.green('WORLD 1-1')} ${pc.dim('— SELECT YOUR MISSION')}
  ${pc.yellow('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')}

  ${pc.green('>')} ${pc.bold('Generate a .env file')}  ${pc.dim('(pull secrets from the cloud)')}
    ${pc.cyan('envilder')}  ${pc.dim('# uses envilder.json → .env by default')}

  ${pc.magenta('>')} ${pc.bold('Sync .env back to cloud')}  ${pc.dim('(push secrets up)')}
    ${pc.cyan('envilder --push')}  ${pc.dim('# uses envilder.json + .env by default')}

  ${pc.red('>')} ${pc.bold('Push a single secret')}  ${pc.dim('(also records it in envilder.json)')}
    ${pc.cyan('envilder --key=API_KEY --secret-path=/my/path')}  ${pc.dim('# asks for the value, hidden')}
    ${pc.cyan('envilder --key=API_KEY --value=s3cret --secret-path=/my/path --no-map-update')}  ${pc.dim('# push only')}

  ${pc.blue('>')} ${pc.bold('Use Azure Key Vault')}
    ${pc.cyan('envilder --provider=azure --vault-url=https://my-vault.vault.azure.net')}

  ${pc.yellow('>')} ${pc.bold('Run a command with secrets')}  ${pc.dim('(nothing written to disk)')}
    ${pc.cyan('envilder exec -- npm run dev')}  ${pc.dim('# see: envilder exec --help')}

  ${pc.green('>')} ${pc.bold('Check the map file and its secrets')}  ${pc.dim('(no value is read)')}
    ${pc.cyan('envilder validate')}  ${pc.dim('# see: envilder validate --help')}
`;

  program
    .name('envilder')
    .description(banner)
    .version(version)
    .enablePositionalOptions()
    .helpCommand(false)
    // Inherited by `exec`, which is created after this call.
    .configureOutput({
      // Parse errors can quote secrets typed by the user (#554).
      outputError: (message, write) =>
        write(redactParseError(message, knownOptionsOf(program))),
    })
    .option(
      '--map <path>',
      `Path to the JSON file with environment variable mapping (default: ${DEFAULT_MAP_FILE}); a single-secret push creates or updates it`,
    )
    .option(
      '--envfile <path>',
      `Path to the .env file to be generated or imported (default: ${DEFAULT_ENV_FILE})`,
    )
    .option('--profile <name>', 'AWS CLI profile to use (optional)')
    .option(
      '--provider <name>',
      'Cloud provider to use: aws or azure (default: aws)',
    )
    .option(
      '--vault-url <url>',
      'Azure Key Vault URL (overrides $config.vaultUrl in map file)',
    )
    .option('--push', 'Push a map-file-backed .env file to the cloud provider')
    .option(
      '--key <name>',
      'Environment variable name; with --value and --secret-path, performs a single-secret push (no --push required)',
    )
    .option(
      '--value <value>',
      'Secret value; with --key and --secret-path, performs a single-secret push (no --push required). When it is left out, an interactive terminal asks for it without showing it',
    )
    .option(
      '--secret-path <path>',
      'Cloud secret path; with --key and --value, performs a single-secret push (no --push required)',
    )
    .option(
      '--ssm-path <path>',
      '[DEPRECATED: use --secret-path] Alias for --secret-path',
    )
    .option(
      '--no-map-update',
      `Single-secret push only: do not read, create or update the map file (by default the mapping is recorded in ${DEFAULT_MAP_FILE} or --map)`,
    )
    .hook('preAction', (thisCommand, actionCommand) => {
      // Root options placed before a subcommand are rejected by it instead.
      if (actionCommand !== thisCommand) {
        return;
      }
      const opts = thisCommand.opts();
      // Alias on presence, not truthiness: an explicitly empty --ssm-path must
      // reach the single-secret guard below instead of vanishing silently.
      if (opts.ssmPath !== undefined) {
        console.warn(
          pc.yellow(
            '⚠️  --ssm-path is deprecated and will be removed in a future release. Use --secret-path instead.',
          ),
        );
        if (opts.secretPath === undefined) {
          thisCommand.setOptionValue('secretPath', opts.ssmPath);
        }
      }
    })
    .action(
      async ({
        provider,
        vaultUrl,
        ...options
      }: CliOptions & { provider?: string; vaultUrl?: string }) => {
        const singleSecretOptions = [
          options.key,
          options.value,
          options.secretPath,
        ];
        const hasPartialSingleSecretOptions =
          singleSecretOptions.some((option) => option !== undefined) &&
          !singleSecretOptions.every((option) => Boolean(option));
        const isValueMissing =
          Boolean(options.key) &&
          Boolean(options.secretPath) &&
          options.value === undefined;
        const asksForValue = isValueMissing && canAskForValue(process);
        if (hasPartialSingleSecretOptions && !asksForValue) {
          throw new InvalidArgumentError(
            'Single-secret push requires non-empty --key, --value, and --secret-path.',
          );
        }
        rejectWindowsSecretPath(options.secretPath);

        const mode = DispatchActionCommand.determineOperationMode(options);
        const isPushSingle = asksForValue || mode === OperationMode.PUSH_SINGLE;
        const resolvedMap = isPushSingle
          ? resolveSingleSecretMapFile(options.map, options.mapUpdate)
          : resolveMapFile(options.map);
        const resolvedEnvfile = resolveEnvfile(options.envfile);

        // A single-secret push may name a map file that does not exist yet:
        // it is created once the push options are validated.
        const mapFileExists =
          resolvedMap !== undefined &&
          (!isPushSingle || existsSync(resolvedMap));
        const fileConfig =
          resolvedMap !== undefined && mapFileExists
            ? await readMapFileConfig(resolvedMap)
            : {};

        const config: MapFileConfig = {
          ...fileConfig,
          ...(provider && { provider }),
          ...(vaultUrl && { vaultUrl }),
          ...(options.profile && { profile: options.profile }),
        };

        const resolvedOptions: CliOptions = {
          ...options,
          map: resolvedMap,
          envfile: resolvedEnvfile,
          ...(isPushSingle &&
            resolvedMap !== undefined && {
              mapTarget: mapFileUpdater.resolveTarget(config),
            }),
        };

        serviceProvider = Startup.build()
          .configureServices()
          .configureInfrastructure(config)
          .create();

        if (isPushSingle) {
          const logger = serviceProvider.get<ILogger>(TYPES.ILogger);
          const providerName = mapFileUpdater.resolveTarget(config).provider;
          const origin =
            providerName === 'azure' ? vaultOrigin(config.vaultUrl) : undefined;
          const vaultInfo = origin ? `, vault=${origin}` : '';
          const source = mapFileExists
            ? `configuration from ${resolvedMap}`
            : 'configuration';
          logger.info(`Using ${source}: provider=${providerName}${vaultInfo}`);
        }

        if (asksForValue && options.key && options.secretPath) {
          resolvedOptions.value = await askHiddenValue(
            {
              key: options.key,
              secretPath: options.secretPath,
              mapFile: resolvedMap,
            },
            { input: process.stdin, output: process.stderr },
          );
        }

        await executeWithSsoRecovery(() => executeCommand(resolvedOptions));
      },
    );

  registerExecCommand(program);
  registerValidateCommand(program);
  rejectDashValues(program, 1);

  try {
    await program.parseAsync(process.argv);
  } catch (error) {
    if (error instanceof DashValueError) {
      // Same plain format as the parser's own errors.
      process.stderr.write(missingArgumentMessage(error.flags));
      throw new SilentExitError(error.exitCode);
    }
    // Only the exec subcommand overrides Commander's exit, so a parse error
    // reaching this point belongs to exec and uses its exit code. Commander
    // has already printed the message. `validate` fails with 1, which
    // Commander's own exit already uses.
    if (error instanceof CommanderError) {
      if (error.exitCode === 0) {
        return;
      }
      throw new SilentExitError(EXEC_ENVILDER_FAILURE);
    }
    throw error;
  }
}

/**
 * The options a command registers, flagged with whether `--help` lists them,
 * so parse-error suggestions only ever name visible options of the command
 * being parsed.
 */
function knownOptionsOf(command: Command): KnownOption[] {
  const visible = command.createHelp().visibleOptions(command);
  const all = [...command.options, ...visible];
  const byFlags = new Map<string, KnownOption>();
  for (const option of all) {
    byFlags.set(option.flags, {
      flags: option.flags,
      long: option.long,
      visible: visible.includes(option),
    });
  }
  return [...byFlags.values()];
}

/**
 * Thrown by the option parser when a path or name option would take the next
 * option as its value, for example `--map --key=...`.
 */
class DashValueError extends Error {
  constructor(
    readonly flags: string,
    readonly exitCode: number,
  ) {
    super(`option '${flags}' argument missing`);
  }
}

const DASH_GUARDED_OPTIONS = new Set([
  '--map',
  '--envfile',
  '--profile',
  '--provider',
  '--vault-url',
  '--key',
  '--secret-path',
  '--ssm-path',
]);

/**
 * Path and name options never accept a value that starts with `-`: such a
 * value is almost always the next option, and accepting it would silently
 * swallow that option (and later echo it). `--value` is exempt because a
 * secret may legitimately start with `-`. One parser serves the root command
 * and `exec`.
 */
function rejectDashValues(command: Command, exitCode: number): void {
  for (const option of command.options) {
    if (!option.required || !DASH_GUARDED_OPTIONS.has(option.long ?? '')) {
      continue;
    }
    option.argParser((value: string) => {
      if (value.startsWith('-')) {
        throw new DashValueError(option.flags, exitCode);
      }
      return value;
    });
  }
}

function registerExecCommand(program: Command): void {
  const exec = program
    .command('exec')
    .summary('Run a command with the resolved secrets in its environment')
    .description(
      'Resolve every secret declared in the map file and run <command> with ' +
        'those values in its environment, without writing anything to disk.\n\n' +
        'Envilder options come first. The command starts at the first ' +
        'argument that is not an Envilder option (or right after "--"), and ' +
        'everything from there on is passed to the command verbatim.',
    )
    .usage('[options] [--] <command> [args...]')
    .argument('[command]', 'Command to run')
    .argument('[args...]', 'Arguments passed to the command verbatim')
    .option(
      '--map <path>',
      `Path to the JSON file with environment variable mapping (default: ${DEFAULT_MAP_FILE})`,
    )
    .option('--profile <name>', 'AWS CLI profile to use (optional)')
    .option(
      '--provider <name>',
      'Cloud provider to use: aws or azure (default: aws)',
    )
    .option(
      '--vault-url <url>',
      'Azure Key Vault URL (overrides $config.vaultUrl in map file)',
    )
    // Pull and push options are declared only to reject them with a clear
    // message instead of a generic "unknown option".
    .addOption(new Option('--envfile <path>').hideHelp())
    .addOption(new Option('--push').hideHelp())
    .addOption(new Option('--key <name>').hideHelp())
    .addOption(new Option('--value <value>').hideHelp())
    .addOption(new Option('--secret-path <path>').hideHelp())
    .addOption(new Option('--ssm-path <path>').hideHelp())
    .addHelpText('after', EXEC_HELP)
    .passThroughOptions()
    .exitOverride()
    .action(
      async (
        commandName: string | undefined,
        childArgs: string[] | undefined,
        options: ExecOptions,
        execCommand: Command,
      ) => {
        // Exec's own usage errors come first: their messages never echo
        // option values, unlike the root-option suggestion.
        const usageError = findExecUsageError(commandName, options);
        if (usageError !== undefined || commandName === undefined) {
          console.error(pc.red(`error: ${usageError}`));
          throw new SilentExitError(EXEC_ENVILDER_FAILURE);
        }
        rejectRootOptionsBeforeExec(
          (execCommand.parent?.opts() ?? {}) as ExecOptions,
          options,
          commandName,
          childArgs ?? [],
        );
        await runExec(commandName, childArgs ?? [], options);
      },
    );

  // Suggestions for exec's parse errors come from exec's own options.
  exec.configureOutput({
    outputError: (message, write) =>
      write(redactParseError(message, knownOptionsOf(exec))),
  });
  rejectDashValues(exec, EXEC_ENVILDER_FAILURE);
}

function registerValidateCommand(program: Command): void {
  const validate = program
    .command('validate')
    .summary('Check the map file before pulling, pushing or running a command')
    .description(
      'Check that the map file is valid JSON, matches the map file schema, ' +
        'and resolves to a coherent provider configuration (flags take ' +
        'precedence over $config), then check that every secret it declares ' +
        'exists in the provider with the current credentials. Every problem ' +
        'is reported with the key that causes it. Secret values are never ' +
        'printed.\n\n' +
        'With --envfile the keys of a local env file are compared with the ' +
        'variables the map file declares, and each declared value is ' +
        'compared with its remote value; only "matches" or "differs" is ' +
        'printed.\n\n' +
        'With --offline nothing but local files is read: no provider is ' +
        'called and no credentials are needed. With --envfile, only the ' +
        'keys are compared.\n\n' +
        'With --format json one JSON document is printed to stdout and ' +
        'everything else goes to stderr.',
    )
    .option(
      '--offline',
      'Validate the map file locally without calling the provider',
    )
    .option(
      '--envfile <path>',
      'Compare the keys and the values of this env file with the map file',
    )
    .option('--format <format>', 'Output format: text or json (default: text)')
    .option(
      '--map <path>',
      `Path to the JSON file with environment variable mapping (default: ${DEFAULT_MAP_FILE})`,
    )
    .option('--profile <name>', 'AWS CLI profile to use (optional)')
    .option(
      '--provider <name>',
      'Cloud provider to use: aws or azure (default: aws)',
    )
    .option(
      '--vault-url <url>',
      'Azure Key Vault URL (overrides $config.vaultUrl in map file)',
    )
    .addHelpText('after', VALIDATE_HELP)
    .action(async (options: ValidateOptions, validateCommand: Command) => {
      rejectRootOptionsBeforeValidate(
        (validateCommand.parent?.opts() ?? {}) as ExecOptions,
      );
      rejectInvalidValidateOptions(options);
      if (options.format === 'json') {
        await runJsonValidation(options);
        return;
      }
      await runValidation(options, TEXT_OUTPUT);
    });

  validate.configureOutput({
    outputError: (message, write) =>
      write(redactParseError(message, knownOptionsOf(validate))),
  });
  rejectDashValues(validate, 1);
}

const VALIDATE_HELP = `
Examples:
  envilder validate
  envilder validate --map=config/envilder.json --profile=dev
  envilder validate --provider=azure --vault-url=https://my-vault.vault.azure.net
  envilder validate --offline
  envilder validate --envfile=.env
  envilder validate --offline --envfile=.env
  envilder validate --format=json

Exit codes:
  0  the map file is valid, every declared secret exists and, with
     --envfile, every declared variable is in the env file once (without
     --offline, with the remote value)
  1  the map file or the options are not valid, a secret is missing or
     cannot be checked, the credentials are missing or expired, or the env
     file is missing, lacks a declared variable, repeats a key or holds a
     value that differs
Variables only in the env file are warnings and do not change the exit code.
--format=json does not change the exit codes.

See docs/validate-command.md.`;

/**
 * Root options written before `validate` are parsed by the root command and
 * never reach it. Reject them by name instead of validating something else
 * than what was asked; values are not echoed, since `--value` can be a secret.
 */
function rejectRootOptionsBeforeValidate(rootOptions: ExecOptions): void {
  const misplaced = [
    ...EXEC_COMPATIBLE_ROOT_OPTIONS,
    ...EXEC_INCOMPATIBLE_ROOT_OPTIONS,
  ].filter(([name]) => rootOptions[name] !== undefined);
  if (misplaced.length === 0) {
    return;
  }
  const flags = misplaced.map(([, flag]) => flag).join(', ');
  console.error(
    pc.red(`error: Put envilder options after "validate" (found ${flags}).`),
  );
  throw new SilentExitError(1);
}

/**
 * Rejects option combinations that cannot be honoured, before any file is
 * read or any provider is called.
 */
function rejectInvalidValidateOptions(options: ValidateOptions): void {
  const problem = findInvalidValidateOption(options);
  if (problem !== undefined) {
    console.error(pc.red(`error: ${problem}`));
    throw new SilentExitError(1);
  }
}

function findInvalidValidateOption(
  options: ValidateOptions,
): string | undefined {
  if (
    options.format !== undefined &&
    !VALIDATE_FORMATS.includes(options.format)
  ) {
    // The value is not echoed: it can be anything the user typed.
    return `--format must be ${VALIDATE_FORMATS.join(' or ')}.`;
  }
  return undefined;
}

const VALIDATE_FORMATS: readonly string[] = ['text', 'json'];

/**
 * Where `envilder validate` reports each step. Text output prints as it
 * goes; JSON output collects the results and prints them once at the end, so
 * its logger and its SSO login prompt keep stdout free.
 */
type ValidationOutput = {
  readonly logger: ILogger;
  readonly ssoRecovery: Partial<RecoveryDeps>;
  mapFileChecked(path: string, violations: readonly MapFileViolation[]): void;
  envFileChecked(path: string, comparison: EnvFileKeyComparison): void;
  remoteSkipped(): void;
  keysChecked(
    checks: readonly RemoteKeyCheck[],
    provider: string,
    source: string,
  ): void;
  valuesCompared(checks: readonly EnvValueCheck[], source: string): void;
  failed(failures: string): void;
};

const TEXT_OUTPUT: ValidationOutput = {
  logger: new ConsoleLogger(),
  ssoRecovery: {},
  mapFileChecked: printMapFileCheck,
  envFileChecked: printEnvFileComparison,
  remoteSkipped: () =>
    console.log(
      pc.dim(
        '  Remote validation skipped (--offline): no provider was called, ' +
          'so the secrets were not checked.',
      ),
    ),
  keysChecked: (checks, _provider, source) =>
    printRemoteKeyChecks(checks, source),
  valuesCompared: printValueChecks,
  failed: (failures) =>
    console.error(pc.red(`✗ Validation failed: ${failures}`)),
};

function jsonOutput(results: ValidationResults): ValidationOutput {
  return {
    logger: new StderrConsoleLogger(),
    ssoRecovery: {
      // The prompt is on stderr, so stdout may be redirected to a file.
      isInteractive: () =>
        Boolean(process.stdin.isTTY) && Boolean(process.stderr.isTTY),
      confirm: createConfirm(process.stderr),
      runLogin: createRunLogin({ stdout: 'stderr' }),
    },
    mapFileChecked: (path, violations) => {
      results.mapFile = { path, violations };
    },
    envFileChecked: (path, comparison) => {
      results.envFile = { path, comparison };
    },
    remoteSkipped: () => {},
    keysChecked: (checks, provider) => {
      results.keys = { provider, checks };
    },
    valuesCompared: (checks) => {
      results.values = checks;
    },
    failed: () => {},
  };
}

/** Exit 1 because a check failed, as opposed to a run that stopped early. */
class ValidationFailedError extends SilentExitError {
  constructor() {
    super(1);
  }
}

async function runValidation(
  options: ValidateOptions,
  output: ValidationOutput,
): Promise<void> {
  if (options.offline) {
    await runOfflineValidation(options, output);
    return;
  }
  await runRemoteValidation(options, output);
}

/**
 * Runs the validation and prints exactly one JSON document to stdout,
 * whatever the outcome; the exit code is the same as with text output. When
 * the run stops before every check finished, the document says why in
 * `error`, and the usual message still goes to stderr.
 */
async function runJsonValidation(options: ValidateOptions): Promise<void> {
  const results: ValidationResults = { offline: options.offline === true };
  let error: unknown;
  try {
    await runValidation(options, jsonOutput(results));
  } catch (caught) {
    if (!(caught instanceof ValidationFailedError)) {
      error =
        caught instanceof SilentExitError
          ? new Error('Validation stopped before every check finished.')
          : caught;
    }
    throw caught;
  } finally {
    console.log(JSON.stringify(toValidationJson(results, error), null, 2));
  }
}

async function runOfflineValidation(
  options: ValidateOptions,
  output: ValidationOutput,
): Promise<void> {
  const mapPath = await validateMapFileOffline(options, output);
  const envFile = await checkEnvFileKeys(mapPath, options.envfile, output);
  output.remoteSkipped();
  failOnSummaries([envFile?.failures ?? ''], output);
}

/**
 * Reports `<summaries>` as failed and exits with 1 when any summary is not
 * empty.
 */
function failOnSummaries(
  summaries: readonly string[],
  output: ValidationOutput,
): void {
  const failures = summaries.filter((summary) => summary !== '').join(', ');
  if (failures !== '') {
    output.failed(failures);
    throw new ValidationFailedError();
  }
}

type EnvFileCheck = {
  readonly path: string;
  readonly comparison: EnvFileKeyComparison;
  /** What fails, for example `1 missing from .env`; empty when nothing does. */
  readonly failures: string;
};

/**
 * Compares the env file keys with the declared variables, without calling
 * any provider, and reports the result. Does nothing without `--envfile`.
 */
async function checkEnvFileKeys(
  mapPath: string,
  envfileOption: string | undefined,
  output: ValidationOutput,
): Promise<EnvFileCheck | undefined> {
  if (envfileOption === undefined) {
    return undefined;
  }
  const path = resolveEnvfile(envfileOption);
  const container = Startup.build()
    .configureOfflineValidation(output.logger)
    .create();
  const handler = container.get<ValidateEnvFileKeysCommandHandler>(
    TYPES.ValidateEnvFileKeysCommandHandler,
  );
  const comparison = await handler.handle(
    ValidateEnvFileKeysCommand.create(mapPath, path),
  );
  output.envFileChecked(path, comparison);
  return {
    path,
    comparison,
    failures: envFileComparer.summarizeKeyFailures(comparison, basename(path)),
  };
}

function printEnvFileComparison(
  path: string,
  comparison: EnvFileKeyComparison,
): void {
  const name = basename(path);
  const declaredCount = comparison.present.length + comparison.missing.length;
  console.log(pc.bold(`Checking env file ${path}`));
  const rows = [
    ...comparison.missing.map((key) => ({
      key,
      ok: false,
      text: `missing from ${name}`,
    })),
    ...comparison.duplicates.map(({ key, count }) => ({
      key,
      ok: false,
      text: `duplicated in ${name} (${count} assignments)`,
    })),
  ];
  const width = Math.max(
    0,
    ...rows.map((row) => row.key.length),
    ...comparison.undeclared.map((key) => key.length),
  );
  for (const row of rows) {
    console.log(
      `  ${pc.red('✗')} ${pc.bold(row.key.padEnd(width))}  ${pc.red(row.text)}`,
    );
  }
  for (const key of comparison.undeclared) {
    console.log(
      `  ${pc.yellow('⚠')} ${pc.bold(key.padEnd(width))}  ` +
        pc.yellow('not declared in map file'),
    );
  }
  if (rows.length === 0) {
    console.log(
      pc.green(
        declaredCount === 1
          ? `✓ The 1 declared variable is in ${name}`
          : `✓ All ${declaredCount} declared variables are in ${name}`,
      ),
    );
  }
}

/**
 * Checks the map file without calling any provider. Reports the result and
 * returns the map file path when it is valid; reports every violation and
 * exits with 1 otherwise.
 */
async function validateMapFileOffline(
  options: ValidateOptions,
  output: ValidationOutput,
): Promise<string> {
  const mapPath = resolveMapFile(options.map);
  const container = Startup.build()
    .configureOfflineValidation(output.logger)
    .create();
  const handler = container.get<ValidateMapFileCommandHandler>(
    TYPES.ValidateMapFileCommandHandler,
  );
  const violations = await handler.handle(
    ValidateMapFileCommand.create(
      mapPath,
      {
        provider: options.provider,
        profile: options.profile,
        vaultUrl: options.vaultUrl,
      },
      SUPPORTED_PROVIDERS,
    ),
  );

  output.mapFileChecked(mapPath, violations);
  if (violations.length > 0) {
    throw new ValidationFailedError();
  }
  return mapPath;
}

function printMapFileCheck(
  mapPath: string,
  violations: readonly MapFileViolation[],
): void {
  if (violations.length === 0) {
    console.log(pc.green(`✓ Map file valid: ${mapPath}`));
    return;
  }
  const count =
    violations.length === 1 ? '1 problem' : `${violations.length} problems`;
  console.error(pc.red(`✗ Map file invalid: ${mapPath} (${count})`));
  for (const violation of violations) {
    console.error(`  ${pc.red('•')} ${violation.message}`);
  }
}

/**
 * Validates the map file offline first, so an invalid file never reaches the
 * provider, then checks that every declared secret exists. Lists each
 * variable with its path and status; values are never read.
 */
async function runRemoteValidation(
  options: ValidateOptions,
  output: ValidationOutput,
): Promise<void> {
  const mapPath = await validateMapFileOffline(options, output);
  const envFile = await checkEnvFileKeys(mapPath, options.envfile, output);
  const fileConfig = await readMapFileConfig(mapPath);
  const config: MapFileConfig = {
    ...fileConfig,
    ...(options.provider && { provider: options.provider }),
    ...(options.vaultUrl && { vaultUrl: options.vaultUrl }),
    ...(options.profile && { profile: options.profile }),
  };

  const container = Startup.build()
    .configureRemoteValidation(output.logger)
    .configureInfrastructure(config)
    .create();
  const handler = container.get<ValidateRemoteKeysCommandHandler>(
    TYPES.ValidateRemoteKeysCommandHandler,
  );

  let checks: RemoteKeyCheck[] = [];
  await executeWithSsoRecovery(async () => {
    checks = await handler.handle(ValidateRemoteKeysCommand.create(mapPath));
  }, output.ssoRecovery);

  const source = describeSecretSource(config);
  output.keysChecked(
    checks,
    mapFileUpdater.resolveTarget(config).provider,
    source,
  );

  let valueFailures = '';
  if (envFile !== undefined) {
    valueFailures = await compareEnvFileValues(
      container,
      mapPath,
      envFile,
      checks,
      source,
      output,
    );
  }

  failOnSummaries(
    [summarizeFailures(checks), envFile?.failures ?? '', valueFailures],
    output,
  );
}

/**
 * Compares the env file value of every declared variable that is both in the
 * env file and exists remotely; the others already fail. Prints only
 * `matches`, `differs` or `unreadable` per variable and returns what fails.
 */
async function compareEnvFileValues(
  container: Container,
  mapPath: string,
  envFile: EnvFileCheck,
  checks: readonly RemoteKeyCheck[],
  source: string,
  output: ValidationOutput,
): Promise<string> {
  const inEnvFile = new Set(envFile.comparison.present);
  const variables = checks
    .filter((check) => check.status === 'exists')
    .map((check) => check.variable)
    .filter((variable) => inEnvFile.has(variable));
  if (variables.length === 0) {
    return '';
  }

  const handler = container.get<CompareEnvFileValuesCommandHandler>(
    TYPES.CompareEnvFileValuesCommandHandler,
  );
  let valueChecks: EnvValueCheck[] = [];
  await executeWithSsoRecovery(async () => {
    valueChecks = await handler.handle(
      CompareEnvFileValuesCommand.create(mapPath, envFile.path, variables),
    );
  }, output.ssoRecovery);
  output.valuesCompared(valueChecks, source);
  return envFileComparer.summarizeValueFailures(valueChecks);
}

function printValueChecks(
  checks: readonly EnvValueCheck[],
  source: string,
): void {
  const count = checks.length === 1 ? '1 value' : `${checks.length} values`;
  console.log(pc.bold(`Comparing ${count} with ${source}`));
  const width = Math.max(0, ...checks.map((c) => c.variable.length));
  for (const check of checks) {
    const matches = check.status === 'matches';
    const reason =
      check.reason === undefined ? '' : pc.dim(` (${check.reason})`);
    console.log(
      `  ${matches ? pc.green('✓') : pc.red('✗')} ` +
        `${pc.bold(check.variable.padEnd(width))}  ` +
        `${matches ? pc.green(check.status) : pc.red(check.status)}${reason}`,
    );
  }
  if (envFileComparer.summarizeValueFailures(checks) === '') {
    console.log(
      pc.green(
        checks.length === 1
          ? '✓ The 1 compared value matches'
          : `✓ All ${count} match`,
      ),
    );
  }
}

function printRemoteKeyChecks(
  checks: readonly RemoteKeyCheck[],
  source: string,
): void {
  const count = checks.length === 1 ? '1 secret' : `${checks.length} secrets`;
  // A blank line separates the block from the AWS identity banner above it.
  console.log(`\n${pc.bold(`Checking ${count} in ${source}`)}`);
  const variableWidth = Math.max(0, ...checks.map((c) => c.variable.length));
  const pathWidth = Math.max(0, ...checks.map((c) => c.path.length));
  for (const check of checks) {
    const exists = check.status === 'exists';
    const status = describeSecretExistenceStatus(check.status);
    const reason =
      check.reason === undefined ? '' : pc.dim(` (${check.reason})`);
    console.log(
      `  ${exists ? pc.green('✓') : pc.red('✗')} ` +
        `${pc.bold(check.variable.padEnd(variableWidth))}  ` +
        `${pc.dim(check.path.padEnd(pathWidth))}  ` +
        `${exists ? pc.green(status) : pc.red(status)}${reason}`,
    );
  }
  if (summarizeFailures(checks) === '') {
    console.log(
      `\n${pc.green(
        checks.length === 1 ? '✓ 1 secret exists' : `✓ All ${count} exist`,
      )}`,
    );
  }
}

const EXEC_HELP = `
Examples:
  envilder exec -- npm run dev
  envilder exec --map=config/envilder.json node server.js
  envilder exec --provider=azure --vault-url=https://my-vault.vault.azure.net -- dotnet run
  envilder exec -- -command-starting-with-dash

Exit codes:
  n      the command's own exit code
  128+n  the command was killed by signal n
  125    Envilder failed before starting the command (bad options, missing
         command, unresolved secrets, credentials)
  126    the command exists but cannot be executed
  127    the command was not found

Exec mode is fail-closed: the command never starts when a secret is missing,
empty or unreadable. Mapped values override inherited variables. No shell is
involved; use "envilder exec -- sh -c '...'" for shell features.
The command and everything it starts can read the secrets: exec mode is not
a sandbox. See docs/exec-command.md.`;

const EXEC_COMPATIBLE_ROOT_OPTIONS: ReadonlyArray<[keyof ExecOptions, string]> =
  [
    ['map', '--map'],
    ['profile', '--profile'],
    ['provider', '--provider'],
    ['vaultUrl', '--vault-url'],
  ];
const EXEC_INCOMPATIBLE_ROOT_OPTIONS: ReadonlyArray<
  [keyof ExecOptions, string]
> = [
  ['envfile', '--envfile'],
  ['push', '--push'],
  ['key', '--key'],
  ['value', '--value'],
  ['secretPath', '--secret-path'],
  ['ssmPath', '--ssm-path'],
];
/**
 * Root options written before `exec` are parsed by the root command, which
 * exec never reads. Reject them instead of silently ignoring them. Options
 * exec supports are shown moved after `exec`; options it does not support
 * are named only, because their values (for example `--value`) can be
 * secrets. The command is shown by program name only: its arguments can
 * carry secrets too.
 */
function rejectRootOptionsBeforeExec(
  rootOptions: ExecOptions,
  execOptions: ExecOptions,
  commandName: string,
  childArgs: string[],
): void {
  const isSetIn =
    (options: ExecOptions) =>
    ([name]: [keyof ExecOptions, string]) =>
      options[name] !== undefined;
  const compatible = EXEC_COMPATIBLE_ROOT_OPTIONS.filter(isSetIn(rootOptions));
  const incompatible = EXEC_INCOMPATIBLE_ROOT_OPTIONS.filter(
    isSetIn(rootOptions),
  );
  if (compatible.length === 0 && incompatible.length === 0) {
    return;
  }

  const lines: string[] = [];
  if (compatible.length > 0) {
    const optionFor =
      (options: ExecOptions) =>
      ([name, flag]: [keyof ExecOptions, string]) =>
        formatArgument(`${flag}=${options[name]}`);
    const suggestion = [
      'envilder exec',
      ...compatible.map(optionFor(rootOptions)),
      ...EXEC_COMPATIBLE_ROOT_OPTIONS.filter(isSetIn(execOptions)).map(
        optionFor(execOptions),
      ),
      '--',
      formatProgram(commandName, childArgs),
    ].join(' ');
    lines.push(`error: Put envilder options after "exec": ${suggestion}`);
  } else {
    lines.push('error: Put envilder options after "exec".');
  }
  if (incompatible.length > 0) {
    const flags = incompatible.map(([, flag]) => flag).join(', ');
    lines.push(`${flags} cannot be used with exec.`);
  }
  console.error(pc.red(lines.join('\n')));
  throw new SilentExitError(EXEC_ENVILDER_FAILURE);
}

async function runExec(
  commandName: string,
  childArgs: string[],
  options: ExecOptions,
): Promise<void> {
  let exitCode: number;
  try {
    exitCode = await resolveSecretsAndRun(commandName, childArgs, options);
  } catch (error) {
    throw new SilentExitError(reportExecFailure(error));
  }
  process.exitCode = exitCode;
}

function findExecUsageError(
  commandName: string | undefined,
  options: ExecOptions,
): string | undefined {
  if (options.envfile !== undefined) {
    return '--envfile cannot be used with exec: exec mode never reads or writes a .env file.';
  }
  if (options.push !== undefined) {
    return '--push cannot be used with exec.';
  }
  const singleSecretOptions = [
    options.key,
    options.value,
    options.secretPath,
    options.ssmPath,
  ];
  if (singleSecretOptions.some((option) => option !== undefined)) {
    return 'Single-secret push options cannot be used with exec.';
  }
  if (!commandName) {
    return `Missing command. Usage: ${EXEC_USAGE}`;
  }
  return undefined;
}

async function resolveSecretsAndRun(
  commandName: string,
  childArgs: string[],
  options: ExecOptions,
): Promise<number> {
  const mapPath = resolveMapFile(options.map);
  const fileConfig = await readMapFileConfig(mapPath);
  const config: MapFileConfig = {
    ...fileConfig,
    ...(options.provider && { provider: options.provider }),
    ...(options.vaultUrl && { vaultUrl: options.vaultUrl }),
    ...(options.profile && { profile: options.profile }),
  };

  const container = Startup.build()
    .configureExec(createExecSecretMasker(), createExecLogger())
    .configureServices()
    .configureInfrastructure(config)
    .create();
  const dispatcher = container.get<DispatchActionCommandHandler>(
    TYPES.DispatchActionCommandHandler,
  );
  const command = DispatchActionCommand.forExec(
    mapPath,
    commandName,
    childArgs,
    describeSecretSource(config),
  );

  // A write error on stdout or stderr (for example EPIPE on a mask
  // registration) also reaches the write callback, so the masker's flush
  // rejects and the child never starts. Without a listener the 'error' event
  // would crash Envilder.
  // The listener is never removed: the event can be emitted after exec has
  // already failed (for example when resolution rejects after some values
  // were masked), and exec is the last thing this process does, so keeping
  // it has no effect on pull or push.
  for (const stream of [process.stdout, process.stderr]) {
    if (!stream.listeners('error').includes(ignoreStreamError)) {
      stream.on('error', ignoreStreamError);
    }
  }
  return dispatchExec(dispatcher, command);
}

function ignoreStreamError(): void {}

async function dispatchExec(
  dispatcher: DispatchActionCommandHandler,
  command: DispatchActionCommand,
): Promise<number> {
  // An SSO session error can only be raised while resolving secrets, before
  // the child is spawned, so retrying the dispatch never starts it twice.
  let exitCode: number | undefined;
  await executeWithSsoRecovery(
    async () => {
      exitCode = await dispatcher.handleCommand(command);
    },
    {
      // Exec prompts on stderr, so stdout may be redirected for the child.
      isInteractive: () =>
        Boolean(process.stdin.isTTY) && Boolean(process.stderr.isTTY),
      confirm: createConfirm(process.stderr),
      runLogin: createRunLogin({ stdout: 'stderr' }),
      succeeded: () => exitCode === 0,
    },
  );
  if (exitCode === undefined) {
    throw new InvalidArgumentError('Secrets could not be resolved.');
  }
  return exitCode;
}

/**
 * Writes through the exec logger, which may fail before the container
 * exists (reading the map file), so input-derived text in the message is
 * escaped like any other exec output under GitHub Actions.
 */
function reportExecFailure(error: unknown): number {
  if (error instanceof SilentExitError) {
    // SSO recovery was declined or failed and already explained why.
    return EXEC_ENVILDER_FAILURE;
  }
  const logger = createExecLogger();
  const logLines = (text: string) => {
    for (const line of text.split('\n')) {
      logger.error(line);
    }
  };
  if (error instanceof CommandNotFoundError) {
    logLines(pc.red(error.message));
    return EXEC_COMMAND_NOT_FOUND;
  }
  if (error instanceof CommandNotExecutableError) {
    logLines(pc.red(error.message));
    return EXEC_COMMAND_NOT_EXECUTABLE;
  }
  logLines(presentError(error));
  return EXEC_ENVILDER_FAILURE;
}

function describeSecretSource(config: MapFileConfig): string {
  const { provider } = mapFileUpdater.resolveTarget(config);
  if (provider === 'aws' && config.profile) {
    return `${provider}, profile=${config.profile}`;
  }
  if (provider === 'azure' && config.vaultUrl) {
    try {
      return `${provider}, vault=${new URL(config.vaultUrl).host}`;
    } catch {
      return provider;
    }
  }
  return provider;
}

/**
 * Exec writes mask registrations to stderr: the runner reads workflow
 * commands from both streams, and stdout belongs to the child.
 */
function createExecSecretMasker(): ISecretMasker {
  return process.env.GITHUB_ACTIONS === 'true'
    ? new GitHubActionsSecretMasker({ stream: process.stderr })
    : new NoOpSecretMasker();
}

/**
 * Exec logs to stderr, keeping stdout for the child. Under GitHub Actions
 * each message stays one inert line, so input-derived text cannot issue
 * workflow commands ahead of the mask registrations.
 */
function createExecLogger(): ILogger {
  return process.env.GITHUB_ACTIONS === 'true'
    ? new GitHubActionsLogger(new StderrConsoleLogger())
    : new StderrConsoleLogger();
}

/**
 * The vault origin to log, never the full URL, which can carry credentials.
 * `undefined` when the URL does not parse: the Azure client reports that.
 */
function vaultOrigin(vaultUrl: string | undefined): string | undefined {
  if (!vaultUrl) {
    return undefined;
  }
  try {
    return new URL(vaultUrl).origin;
  } catch {
    return undefined;
  }
}

/**
 * The map file a single-secret push records its mapping in: `--map`, or the
 * default in the current directory, which may not exist yet. `undefined` when
 * `--no-map-update` turns the map file off.
 */
function resolveSingleSecretMapFile(
  mapOption: string | undefined,
  mapUpdate: boolean | undefined,
): string | undefined {
  if (mapUpdate === false) {
    return undefined;
  }
  return mapOption === undefined ? DEFAULT_MAP_FILE : resolveMapFile(mapOption);
}

/** Git Bash rewrites `/app/key` as `C:/Program Files/Git/app/key`. */
function rejectWindowsSecretPath(secretPath: string | undefined): void {
  if (!secretPath || !/^[a-z]:\//i.test(secretPath)) {
    return;
  }
  throw new InvalidArgumentError(
    'Invalid --secret-path value: it is a Windows path. Nothing was pushed. ' +
      'Git Bash turns a value that starts with / into a Windows path. ' +
      'Run the command in PowerShell, or run "export MSYS_NO_PATHCONV=1" first.',
  );
}

function resolveMapFile(mapOption: string | undefined): string {
  if (mapOption !== undefined) {
    const trimmed = mapOption.trim();
    if (trimmed.length === 0) {
      throw new InvalidArgumentError(
        'Invalid --map value: path must not be empty.',
      );
    }
    return trimmed;
  }

  const defaultPath = join(process.cwd(), DEFAULT_MAP_FILE);
  if (existsSync(defaultPath)) {
    return DEFAULT_MAP_FILE;
  }

  throw new InvalidArgumentError(
    `No map file found. Provide --map or create ${DEFAULT_MAP_FILE} in the current directory.`,
  );
}

function resolveEnvfile(envfileOption: string | undefined): string {
  if (envfileOption === undefined) {
    return DEFAULT_ENV_FILE;
  }

  const trimmed = envfileOption.trim();
  if (trimmed.length === 0) {
    throw new InvalidArgumentError(
      'Invalid --envfile value: path must not be empty.',
    );
  }

  return trimmed;
}

function readPackageVersion(): Promise<string> {
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = dirname(__filename);
  const packageJsonPath = join(__dirname, '../../../../../package.json');

  return new PackageVersionReader().getVersion(packageJsonPath);
}
