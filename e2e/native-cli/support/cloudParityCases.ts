import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { FakeAccount } from './fakeAws.js';

export type CloudParityCase = {
  readonly name: string;
  readonly args: readonly string[];
  readonly account: FakeAccount;
  readonly files?: Readonly<Record<string, string>>;
  readonly env?: Readonly<Record<string, string>>;
};

const MAP = '{"API_KEY":"/fake/key-1","DB_URL":"/fake/key-2"}';
const BOTH = {
  '/fake/key-1': 'fake-api-key-value',
  '/fake/key-2': 'fake-db',
};
const ONE = { '/fake/key-1': 'fake-api-key-value' };
const ENV = 'API_KEY=fake-api-key-value\nDB_URL=fake-db\n';

const MANY = Array.from({ length: 12 }, (_, index) => `/fake/many-${index}`);
const MANY_MAP = JSON.stringify(
  Object.fromEntries(MANY.map((path, index) => [`V${index}`, path])),
);
const MANY_PARAMETERS = Object.fromEntries(
  MANY.slice(1).map((path) => [path, 'fake-value']),
);

const PULL: readonly CloudParityCase[] = [
  {
    name: 'PullWritesANewFile',
    args: [],
    account: { parameters: BOTH },
    files: { 'envilder.json': MAP },
  },
  {
    name: 'PullMeetsANullProvider',
    args: [],
    account: { parameters: ONE },
    files: {
      'envilder.json': '{"$config":{"provider":null},"API_KEY":"/fake/key-1"}',
    },
  },
  {
    name: 'PullMeetsAnEmptyProvider',
    args: [],
    account: { parameters: ONE },
    files: {
      'envilder.json': '{"$config":{"provider":""},"API_KEY":"/fake/key-1"}',
    },
  },
  {
    name: 'PullKeepsTheExistingFile',
    args: ['--map=envilder.json', '--envfile=.env'],
    account: { parameters: BOTH },
    files: {
      'envilder.json': MAP,
      '.env': '# fake comment\nOTHER="kept value"\nAPI_KEY=fake-old\n',
    },
  },
  {
    name: 'PullSkipsAMissingSecret',
    args: [],
    account: { parameters: ONE },
    files: { 'envilder.json': MAP, '.env': 'DB_URL=fake-old\n' },
  },
  {
    name: 'PullSkipsAnEmptySecret',
    args: [],
    account: { parameters: { ...ONE, '/fake/key-2': '' } },
    files: { 'envilder.json': MAP },
  },
  {
    name: 'PullMeetsRepeatedKeys',
    args: [],
    account: { parameters: BOTH },
    files: {
      'envilder.json': MAP,
      '.env': 'API_KEY=fake-a\nX=1\nAPI_KEY=fake-b\nX=2\n',
    },
  },
  {
    name: 'PullKeepsCrlf',
    args: [],
    account: { parameters: BOTH },
    files: {
      'envilder.json': MAP,
      '.env': '# fake\r\nOTHER=1\r\nDB_URL=fake-old\r\n',
    },
  },
  {
    name: 'PullWarnsAboutNonPortableNames',
    args: [],
    account: { parameters: ONE },
    files: { 'envilder.json': '{"Fake/Name":"/fake/key-1"}' },
  },
  {
    name: 'PullIsDenied',
    args: [],
    account: { parameters: BOTH, denied: ['/fake/key-2'] },
    files: { 'envilder.json': MAP },
  },
  {
    name: 'PullMeetsExpiredCredentials',
    args: [],
    account: { expired: true },
    files: { 'envilder.json': MAP },
  },
];

const VALIDATE: readonly CloudParityCase[] = [
  {
    name: 'ValidateFindsEverySecret',
    args: ['validate'],
    account: { parameters: BOTH },
    files: { 'envilder.json': MAP },
  },
  {
    name: 'ValidateMissesASecret',
    args: ['validate', '--format=json'],
    account: { parameters: ONE },
    files: { 'envilder.json': MAP },
  },
  {
    name: 'ValidateChecksSeveralBatches',
    args: ['validate'],
    account: { parameters: MANY_PARAMETERS, denied: [MANY[3]] },
    files: { 'envilder.json': MANY_MAP },
  },
  {
    name: 'ValidateComparesValues',
    args: ['validate', '--envfile=.env'],
    account: { parameters: BOTH },
    files: {
      'envilder.json': MAP,
      '.env': 'API_KEY=fake-api-key-value\nDB_URL=fake-other\nEXTRA=1\n',
    },
  },
  {
    name: 'ValidateComparesValuesAsJson',
    args: ['validate', '--envfile=.env', '--format=json'],
    account: { parameters: { ...ONE, '/fake/key-2': '' } },
    files: {
      'envilder.json': MAP,
      '.env': 'API_KEY=fake-api-key-value\nDB_URL=\nDB_URL=\n',
    },
  },
  {
    name: 'ValidateMeetsExpiredCredentials',
    args: ['validate', '--format=json'],
    account: { expired: true },
    files: { 'envilder.json': MAP },
  },
];

const PUSH_SINGLE = [
  '--key=NEW_KEY',
  '--value=fake-new-secret-value',
  '--secret-path=/fake/new-1',
];

const PUSH: readonly CloudParityCase[] = [
  {
    name: 'SingleSecretCreatesTheMapFile',
    args: PUSH_SINGLE,
    account: {},
  },
  {
    name: 'SingleSecretIsAddedToTheMapFile',
    args: PUSH_SINGLE,
    account: {},
    files: { 'envilder.json': MAP },
  },
  {
    name: 'SingleSecretIsDenied',
    args: PUSH_SINGLE,
    account: { denied: ['/fake/new-1'] },
    files: { 'envilder.json': MAP },
  },
  {
    name: 'EnvFileIsPushed',
    args: ['--push'],
    account: {},
    files: { 'envilder.json': MAP, '.env': ENV },
  },
  {
    name: 'EnvFileMissesAVariable',
    args: ['--push'],
    account: {},
    files: { 'envilder.json': MAP, '.env': 'API_KEY=fake-api-key-value\n' },
  },
  {
    name: 'EnvFileHasConflictingValues',
    args: ['--push'],
    account: {},
    files: {
      'envilder.json': '{"A":"/fake/key-1","B":"/fake/key-1"}',
      '.env': 'A=fake-first-value\nB=fake-second-value\n',
    },
  },
  {
    name: 'EnvFilePushIsDenied',
    args: ['--push'],
    account: { denied: ['/fake/key-1'] },
    files: {
      'envilder.json': '{"A":"/fake/key-1"}',
      '.env': 'A=fake-first-value\n',
    },
  },
];

const exec = (...command: string[]) => ['exec', '--', ...command];
const PRINT_AND_FAIL = exec(
  'node',
  '-e',
  'process.stdout.write(process.env.API_KEY + "|" + process.env.DB_URL); process.exit(3)',
);
const GITHUB_ACTIONS = { GITHUB_ACTIONS: 'true' };
// Masks are written as each value arrives: one secret keeps their order stable.
const ONE_SECRET_MAP = '{"API_KEY":"/fake/key-1"}';

const EXEC: readonly CloudParityCase[] = [
  {
    name: 'ExecGivesTheCommandTheSecrets',
    args: PRINT_AND_FAIL,
    account: { parameters: BOTH },
    files: { 'envilder.json': MAP },
  },
  {
    name: 'ExecOverridesAnInheritedVariable',
    args: PRINT_AND_FAIL,
    account: { parameters: BOTH },
    files: { 'envilder.json': MAP },
    env: { API_KEY: 'fake-inherited' },
  },
  {
    name: 'ExecMasksSecretsOnGitHubActions',
    args: PRINT_AND_FAIL,
    account: { parameters: { '/fake/key-1': 'fake%line\nfake-second' } },
    files: { 'envilder.json': ONE_SECRET_MAP },
    env: GITHUB_ACTIONS,
  },
  {
    name: 'ExecMissesASecret',
    args: PRINT_AND_FAIL,
    account: { parameters: ONE },
    files: { 'envilder.json': MAP },
  },
  {
    name: 'ExecMissesASecretOnGitHubActions',
    args: PRINT_AND_FAIL,
    account: { parameters: ONE },
    files: { 'envilder.json': MAP },
    env: GITHUB_ACTIONS,
  },
  {
    name: 'ExecIsDenied',
    args: PRINT_AND_FAIL,
    account: { parameters: BOTH, denied: ['/fake/key-2'] },
    files: { 'envilder.json': MAP },
  },
  {
    name: 'ExecMeetsExpiredCredentials',
    args: PRINT_AND_FAIL,
    account: { expired: true },
    files: { 'envilder.json': MAP },
  },
  {
    name: 'ExecCannotFindTheCommand',
    args: exec('envilder-no-such-command', 'fake-argument'),
    account: { parameters: BOTH },
    files: { 'envilder.json': MAP },
  },
  {
    name: 'ExecCannotFindTheCommandOnGitHubActions',
    args: exec('envilder-no-such-command\n::stop-commands::fake'),
    account: { parameters: ONE },
    files: { 'envilder.json': ONE_SECRET_MAP },
    env: GITHUB_ACTIONS,
  },
  {
    name: 'ExecRunsACommandKilledByASignal',
    args: exec('node', '-e', "process.kill(process.pid, 'SIGKILL')"),
    account: { parameters: BOTH },
    files: { 'envilder.json': MAP },
  },
  {
    name: 'ExecRunsNpm',
    args: exec('npm', 'pkg', 'get', 'name'),
    account: { parameters: BOTH },
    files: { 'envilder.json': MAP, 'package.json': '{"name":"fake-name"}' },
    env: {
      npm_config_cache: join(tmpdir(), 'envilder-parity-npm'),
      npm_config_update_notifier: 'false',
    },
  },
  {
    name: 'ExecHasNoVariables',
    args: exec('node', '-e', ''),
    account: {},
    files: { 'envilder.json': '{}' },
  },
  {
    name: 'ExecHasNoMapFile',
    args: exec('node', '-v'),
    account: {},
  },
  {
    name: 'ExecReadsAnInvalidMapFile',
    args: exec('node', '-v'),
    account: {},
    files: { 'envilder.json': '{' },
  },
];

export const CLOUD_PARITY_CASES: readonly CloudParityCase[] = [
  ...PULL,
  ...VALIDATE,
  ...PUSH,
  ...EXEC,
];
