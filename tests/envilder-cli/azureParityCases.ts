import type { FakeVaultAccount } from './fakeAzure.js';

export type AzureParityCase = {
  readonly name: string;
  readonly args: readonly string[];
  readonly account: FakeVaultAccount;
  readonly files?: Readonly<Record<string, string>>;
  readonly env?: Readonly<Record<string, string>>;
};

const MAP = '{"API_KEY":"fake/key-1","DB_URL":"/fake-key-2"}';
const BOTH = {
  'fake-key-1': 'fake-api-key-value',
  'fake-key-2': 'fake-db',
};
const ONE = { 'fake-key-1': 'fake-api-key-value' };
const ENV = 'API_KEY=fake-api-key-value\nDB_URL=fake-db\n';

const PUSH_SINGLE = [
  '--key=NEW_KEY',
  '--value=fake-new-secret-value',
  '--secret-path=/fake/new-1',
];

export const AZURE_PARITY_CASES: readonly AzureParityCase[] = [
  {
    name: 'PullWritesANewFile',
    args: [],
    account: { secrets: BOTH },
    files: { 'envilder.json': MAP },
  },
  {
    name: 'PullSkipsAMissingSecret',
    args: [],
    account: { secrets: ONE },
    files: { 'envilder.json': MAP, '.env': 'DB_URL=fake-old\n' },
  },
  {
    name: 'PullIsDenied',
    args: [],
    account: { secrets: BOTH, denied: ['fake-key-2'] },
    files: { 'envilder.json': MAP },
  },
  {
    name: 'PullMeetsCollidingNames',
    args: [],
    account: { secrets: BOTH },
    files: { 'envilder.json': '{"A":"fake/key-1","B":"fake-KEY-1"}' },
  },
  {
    name: 'ValidateFindsEverySecret',
    args: ['validate'],
    account: { secrets: BOTH },
    files: { 'envilder.json': MAP },
  },
  {
    name: 'ValidateMissesADisabledSecret',
    args: ['validate', '--format=json'],
    account: { secrets: BOTH, disabled: ['fake-key-2'] },
    files: { 'envilder.json': MAP },
  },
  {
    name: 'ValidateComparesValues',
    args: ['validate', '--envfile=.env'],
    account: { secrets: BOTH },
    files: {
      'envilder.json': MAP,
      '.env': 'API_KEY=fake-api-key-value\nDB_URL=fake-other\n',
    },
  },
  {
    name: 'ValidateCannotListTheVault',
    args: ['validate', '--format=json'],
    account: { denied: [''] },
    files: { 'envilder.json': MAP },
  },
  {
    name: 'SingleSecretIsPushed',
    args: PUSH_SINGLE,
    account: {},
    files: { 'envilder.json': MAP },
  },
  {
    name: 'SingleSecretIsDenied',
    args: PUSH_SINGLE,
    account: { denied: ['fake-new-1'] },
    files: { 'envilder.json': MAP },
  },
  {
    name: 'EnvFileIsPushed',
    args: ['--push'],
    account: {},
    files: { 'envilder.json': MAP, '.env': ENV },
  },
  {
    name: 'EnvFilePushIsDenied',
    args: ['--push'],
    account: { denied: ['fake-key-1'] },
    files: {
      'envilder.json': '{"A":"fake/key-1"}',
      '.env': 'A=fake-first-value\n',
    },
  },
  {
    name: 'TheCredentialSettingIsUnknown',
    args: [],
    account: {},
    files: { 'envilder.json': MAP },
    env: { AZURE_TOKEN_CREDENTIALS: 'Fake' },
  },
];
