export type ParityCase = {
  readonly name: string;
  readonly args: readonly string[];
  readonly env?: Readonly<Record<string, string>>;
  readonly withoutDefaultMapFile?: true;
};

export const MAP_FILES: Readonly<Record<string, string | Uint8Array>> = {
  'envilder.json': '{"API_KEY":"/fake/api-key","DB_URL":"/fake/db-url"}',
  'azure.json':
    '{"$config":{"provider":"azure","vaultUrl":"https://fake.vault.azure.net"},"TOKEN":"fake-token"}',
  'with space.json': '{"A":"/fake/a"}',
  'ünïcode-💥.json': '{"A":"/fake/a"}',
  'invalid.json': '{\n  "A": "/fake/a",\n  oops\n}',
  'truncated.json': '{"A": "/fake/a"',
  'empty.json': '',
  'blank.json': '  \n ',
  'array.json': '["fake"]',
  'bom.json': '\uFEFF{"A":"/fake/a"}',
  'crlf.json': '{\r\n  "A": "/fake/a",\r\n  "B": tru\r\n}',
  'latin1.json': new Uint8Array([0x7b, 0x22, 0xe9, 0x22, 0x3a, 0x31, 0x7d]),
  'accents.json': '{"ñandú": "/fake/a", "B": }',
  'problems.json': JSON.stringify({
    $schema: 'not a uri',
    $other: 'x',
    $config: { provider: 'gcp', unknown: 1, profile: 7 },
    'BAD NAME': 'fake-value',
    NUMBER: 42,
    NOTHING: null,
    LIST: [],
    'line\u2028break': true,
  }),
  'hostile.json':
    '{"__proto__":"/fake/a","\\u001b[31mRED":{},"$config":{"vaultUrl":"::","provider":"\\u001b[39m"}}',
};

const MAP_FILE_CONDITIONS: Readonly<Record<string, string>> = {
  'envilder.json': 'MapFileIsValid',
  'azure.json': 'MapFileUsesAzure',
  'with space.json': 'MapFileNameHasASpace',
  'ünïcode-💥.json': 'MapFileNameHasUnicode',
  'invalid.json': 'MapFileIsInvalidJson',
  'truncated.json': 'MapFileIsTruncated',
  'empty.json': 'MapFileIsEmpty',
  'blank.json': 'MapFileIsBlank',
  'array.json': 'MapFileIsAnArray',
  'bom.json': 'MapFileStartsWithABom',
  'crlf.json': 'InvalidMapFileUsesCrlf',
  'latin1.json': 'MapFileIsNotUtf8',
  'accents.json': 'InvalidMapFileHasAccents',
  'problems.json': 'MapFileHasSeveralProblems',
  'hostile.json': 'MapFileHasHostileNames',
};

const VALIDATE = ['validate', '--offline'];

const HELP: readonly ParityCase[] = [
  { name: 'RootHelpIsRequested', args: ['--help'] },
  { name: 'RootShortHelpIsRequested', args: ['-h'] },
  { name: 'ExecHelpIsRequested', args: ['exec', '--help'] },
  { name: 'ValidateHelpIsRequested', args: ['validate', '-h'] },
  { name: 'HelpPrecedesACommand', args: ['--help', 'exec'] },
  { name: 'HelpFollowsAnUnknownOption', args: ['--bogus', '--help'] },
  { name: 'HelpFollowsAnOperand', args: ['whatever', '--help'] },
  { name: 'HelpFollowsAnUnknownExecOption', args: ['exec', '--x', 'c', '-h'] },
  { name: 'HelpFollowsValidateOperand', args: ['validate', 'x', '--help'] },
  { name: 'HelpFollowsMisplacedOptions', args: ['--push', 'exec', '--help'] },
  { name: 'HelpIsForced', args: ['--help'], env: { FORCE_COLOR: '1' } },
  { name: 'HelpRunsInCi', args: ['--help'], env: { CI: 'true' } },
  {
    name: 'HelpHasNoColor',
    args: ['--help'],
    env: { CLICOLOR_FORCE: '1', NO_COLOR: '1' },
  },
  { name: 'HelpForceColorIsZero', args: ['-h'], env: { FORCE_COLOR: '0' } },
  {
    name: 'HelpForceColorIsFalse',
    args: ['-h'],
    env: { FORCE_COLOR: 'false' },
  },
  { name: 'HelpCliColorIsForced', args: ['-h'], env: { CLICOLOR_FORCE: '1' } },
  { name: 'ExecHelpIsForced', args: ['exec', '-h'], env: { FORCE_COLOR: '1' } },
  { name: 'VersionIsRequested', args: ['--version'] },
  { name: 'ShortVersionIsRequested', args: ['-V'] },
  { name: 'ShortVersionIsCombined', args: ['-Vxyz'] },
  { name: 'VersionPrecedesErrors', args: ['--version', '--bogus', '--map'] },
  { name: 'VersionFollowsAnUnknownOption', args: ['--bogus', '-V'] },
  { name: 'VersionPrecedesACommand', args: ['-V', 'exec'] },
  { name: 'VersionFollowsExec', args: ['exec', '--version'] },
  { name: 'VersionFollowsValidate', args: ['validate', '-V'] },
];

const SECRET = 'sk-fake-do-not-echo';

const PARSE_ERRORS: readonly ParityCase[] = [
  { name: 'RootOptionIsUnknown', args: ['--bogus'] },
  { name: 'RootOptionIsMistyped', args: [`--vaule=${SECRET}`] },
  { name: 'RootOptionHasSeveralCandidates', args: ['--ma'] },
  { name: 'RootFlagHasAValue', args: [`--push=${SECRET}`] },
  { name: 'RootShortOptionIsUnknown', args: [`-x${SECRET}`] },
  { name: 'ShortOptionIsNotAlphanumeric', args: [`-é${SECRET}`] },
  { name: 'LongOptionIsNotSafe', args: [`--é${SECRET}`] },
  { name: 'LongOptionIsOnlyDashes', args: ['---'] },
  { name: 'LongOptionIsEmpty', args: ['--=x'] },
  { name: 'OptionIsANegativeNumber', args: ['-5'] },
  { name: 'ArgumentIsASingleDash', args: ['-'] },
  { name: 'ArgumentIsUnexpected', args: [SECRET] },
  { name: 'ArgumentsAreUnexpected', args: [SECRET, 'exec'] },
  { name: 'ArgumentIsEmpty', args: [''] },
  { name: 'OptionFollowsTheTerminator', args: ['--', '--help'] },
  { name: 'ValidateFollowsTheTerminator', args: ['--', 'validate', 'x'] },
  { name: 'TerminatorFollowsAnUnknownOption', args: ['--bogus', '--', 'x'] },
  { name: 'CommandFollowsAnUnknownOption', args: ['--bogus', 'validate'] },
  { name: 'UnknownOptionPrecedesAMissingValue', args: ['--bogus', '--map'] },
  { name: 'MapValueIsMissing', args: ['--map'] },
  { name: 'ValueValueIsMissing', args: ['--value'] },
  { name: 'MapValueIsAnOption', args: ['--map', `--value=${SECRET}`] },
  { name: 'MapValueIsAssignedADash', args: ['--map=-x'] },
  { name: 'KeyValueIsAnOption', args: ['--key', '--push'] },
  { name: 'SecretPathValueIsADash', args: ['--secret-path', '-'] },
  { name: 'SsmPathValueIsADash', args: ['--ssm-path', '--'] },
  { name: 'VaultUrlValueIsADash', args: ['--vault-url', '-v'] },
  { name: 'ProfileValueIsADash', args: ['--profile', '-p', 'exec'] },
  { name: 'ExecOptionIsUnknown', args: ['exec', `--mapp=${SECRET}`, 'node'] },
  { name: 'ExecSuggestsNoHiddenOption', args: ['exec', '--kye', 'node'] },
  { name: 'ExecShortOptionIsUnknown', args: ['exec', `-k${SECRET}`, 'node'] },
  { name: 'ExecMapValueIsMissing', args: ['exec', '--map'] },
  { name: 'ExecMapValueIsAnOption', args: ['exec', '--map', '--profile'] },
  { name: 'ExecKeyValueIsAnOption', args: ['exec', '--key', '-x', 'node'] },
  { name: 'ValidateOptionIsUnknown', args: ['validate', '--ofline'] },
  { name: 'ValidateArgumentIsUnexpected', args: ['validate', SECRET] },
  { name: 'ValidateArgumentsAreUnexpected', args: ['validate', 'a', 'b'] },
  { name: 'ValidateMapValueIsMissing', args: ['validate', '--map'] },
  { name: 'ValidateMapValueIsAnOption', args: ['validate', '--map', '-x'] },
  { name: 'ValidateFormatValueIsMissing', args: ['validate', '--format'] },
  { name: 'ValidateEnvfileValueIsADash', args: ['validate', '--envfile', '-'] },
  {
    name: 'ParseErrorRunsWithForcedColor',
    args: ['--bogus'],
    env: { FORCE_COLOR: '1' },
  },
];

const USAGE_ERRORS: readonly ParityCase[] = [
  { name: 'KeyIsAlone', args: ['--key=API_KEY'] },
  { name: 'ValueIsAlone', args: ['--value', `-${SECRET}`] },
  { name: 'SingleSecretValueIsEmpty', args: ['--key=', '--value=a'] },
  {
    name: 'SingleSecretValueIsLeftOutWithoutATerminal',
    args: ['--push', '--key=A', '--secret-path=/a'],
  },
  {
    name: 'SingleSecretValueIsBlankWithoutATerminal',
    args: ['--key=A', '--value=', '--secret-path=/a'],
  },
  {
    name: 'SecretPathIsAWindowsPath',
    args: ['--key=A', '--value=a', '--secret-path=C:/Program Files/Git/a'],
  },
  { name: 'SsmPathIsAlone', args: ['--ssm-path=/fake/path'] },
  { name: 'SsmPathIsEmpty', args: ['--ssm-path='] },
  { name: 'CommandIsMissing', args: ['exec'] },
  { name: 'CommandIsEmpty', args: ['exec', ''] },
  { name: 'CommandIsOnlyATerminator', args: ['exec', '--'] },
  { name: 'ExecHasEnvfile', args: ['exec', '--envfile=.env', 'node'] },
  { name: 'ExecHasPush', args: ['exec', '--push', 'node'] },
  { name: 'ExecHasKey', args: ['exec', '--key=A', 'node'] },
  { name: 'ExecHasValue', args: ['exec', `--value=${SECRET}`, 'node'] },
  { name: 'ExecHasSecretPath', args: ['exec', '--secret-path=/a', 'node'] },
  { name: 'ExecHasSsmPath', args: ['exec', '--ssm-path=/a', 'node'] },
  { name: 'ExecUsageWinsOverRootOptions', args: ['--push', 'exec'] },
  {
    name: 'CompatibleRootOptionPrecedesExec',
    args: ['--map=a b.json', 'exec', 'node', '--token', SECRET],
  },
  {
    name: 'EveryCompatibleRootOptionPrecedesExec',
    args: [
      '--vault-url=https://fake.vault.azure.net',
      '--provider',
      'azure',
      '--profile=dev',
      '--map=m.json',
      'exec',
      '--map=other.json',
      'my tool',
    ],
  },
  {
    name: 'IncompatibleRootOptionsPrecedeExec',
    args: [`--value=${SECRET}`, '--push', 'exec', 'node'],
  },
  {
    name: 'MixedRootOptionsPrecedeExec',
    args: ['--profile=dev', `--ssm-path=${SECRET}`, 'exec', '--', 'node'],
  },
  {
    name: 'RootOptionHoldsControlCharacters',
    args: ['--map=a\n\u001b[31m\u2028"\\\u007f', 'exec', 'né\tx', 'y'],
  },
  {
    name: 'ExecErrorIsColored',
    args: ['--map=m', 'exec', 'node', '--color'],
  },
  {
    name: 'ExecErrorDisablesColor',
    args: ['--map=m', 'exec', 'node', '--no-color'],
    env: { FORCE_COLOR: '1' },
  },
  {
    name: 'ColorCodeIsNested',
    args: ['--map=\u001b[39mx', 'exec', 'node'],
    env: { FORCE_COLOR: '1' },
  },
  {
    name: 'RootOptionPrecedesValidate',
    args: ['--map=m', `--value=${SECRET}`, 'validate', '--offline'],
  },
  {
    name: 'RootFlagPrecedesValidate',
    args: ['--push', 'validate'],
    env: { CI: '1' },
  },
  {
    name: 'MapUpdateFlagPrecedesValidate',
    args: ['--no-map-update', ...VALIDATE],
  },
  { name: 'FormatIsUnknown', args: ['validate', `--format=${SECRET}`] },
  { name: 'FormatIsEmpty', args: [...VALIDATE, '--format='] },
  { name: 'FormatIsADash', args: [...VALIDATE, '--format', '-x'] },
];

const mapCases = Object.keys(MAP_FILES).flatMap((file): ParityCase[] => [
  { name: MAP_FILE_CONDITIONS[file], args: [...VALIDATE, `--map=${file}`] },
  {
    name: `${MAP_FILE_CONDITIONS[file]}ForJson`,
    args: [...VALIDATE, `--map=${file}`, '--format=json'],
  },
]);

const OFFLINE_VALIDATION: readonly ParityCase[] = [
  ...mapCases,
  { name: 'DefaultMapFileExists', args: VALIDATE },
  { name: 'FormatIsText', args: [...VALIDATE, '--format=text'] },
  { name: 'ValidOutputIsForced', args: VALIDATE, env: { FORCE_COLOR: '1' } },
  { name: 'ValidOutputRunsInCi', args: VALIDATE, env: { CI: 'true' } },
  {
    name: 'ValidOutputHasNoColor',
    args: VALIDATE,
    env: { CI: 'true', NO_COLOR: '1' },
  },
  {
    name: 'ForceColorIsZero',
    args: VALIDATE,
    env: { FORCE_COLOR: '0' },
  },
  {
    name: 'ProblemsAreColored',
    args: [...VALIDATE, '--map=problems.json'],
    env: { FORCE_COLOR: '1' },
  },
  { name: 'MapFileIsAbsent', args: [...VALIDATE, '--map=absent.json'] },
  { name: 'MapFileIsADirectory', args: [...VALIDATE, '--map=.'] },
  {
    name: 'AbsentMapFileIsReportedAsJson',
    args: [...VALIDATE, '--map=absent "x".json', '--format=json'],
    env: { FORCE_COLOR: '1' },
  },
  { name: 'MapValueIsEmpty', args: [...VALIDATE, '--map='] },
  { name: 'MapValueIsBlank', args: [...VALIDATE, '--map', ' \u00a0\uFEFF '] },
  { name: 'MapValueIsPadded', args: [...VALIDATE, '--map', ' azure.json\t'] },
  {
    name: 'LastMapValueWins',
    args: [...VALIDATE, '--map=x', '--map=azure.json'],
  },
  {
    name: 'DefaultMapFileIsAbsent',
    args: VALIDATE,
    withoutDefaultMapFile: true,
  },
  {
    name: 'DefaultMapFileIsAbsentForJson',
    args: [...VALIDATE, '--format=json'],
    withoutDefaultMapFile: true,
  },
  { name: 'ProviderIsOverridden', args: [...VALIDATE, '--provider=AZURE'] },
  { name: 'ProviderIsUnsupported', args: [...VALIDATE, '--provider=g c p'] },
  { name: 'ProviderIsEmpty', args: [...VALIDATE, '--provider='] },
  {
    name: 'ProfileDoesNotFitTheProvider',
    args: [...VALIDATE, '--map=azure.json', '--profile=dev'],
  },
  {
    name: 'VaultUrlDoesNotFitTheProvider',
    args: [...VALIDATE, '--vault-url=https://fake.vault.azure.net'],
  },
  {
    name: 'ValidateFollowsTheTerminatorOffline',
    args: ['--', 'validate', '--offline'],
  },
];

export const PARITY_CASES: readonly ParityCase[] = [
  ...HELP,
  ...PARSE_ERRORS,
  ...USAGE_ERRORS,
  ...OFFLINE_VALIDATION,
];
