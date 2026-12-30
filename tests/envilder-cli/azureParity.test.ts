import { spawn } from 'node:child_process';
import { lookup } from 'node:dns/promises';
import { mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import {
  afterAll,
  beforeAll,
  describe,
  expect,
  it,
  type TestContext,
} from 'vitest';
import {
  AZURE_PARITY_CASES,
  type AzureParityCase,
} from './azureParityCases.js';
import {
  createFakeCertificates,
  FAKE_VAULT_HOST,
  type FakeCertificates,
  startFakeAzure,
} from './fakeAzure.js';

const NATIVE_BINARY = process.env.ENVILDER_NATIVE_BIN;
const NODE_CLI = resolve('lib/envilder/apps/cli/entry/Index.js');

/**
 * Trusting a throwaway authority through SSL_CERT_FILE works on Linux only,
 * and the name of the fake vault has to resolve to this machine.
 */
const CAN_RUN =
  Boolean(NATIVE_BINARY) &&
  process.platform === 'linux' &&
  (await lookup(FAKE_VAULT_HOST).then(
    () => true,
    () => false,
  ));
const SKIP_REASON = CAN_RUN
  ? ''
  : ` (skipped: needs ENVILDER_NATIVE_BIN, Linux and ${FAKE_VAULT_HOST})`;

describe.skipIf(!CAN_RUN)(
  `Native CLI parity with a fake Azure Key Vault${SKIP_REASON}`,
  () => {
    let directory: string;
    let certificates: FakeCertificates;

    beforeAll(async () => {
      directory = await mkdtemp(join(tmpdir(), 'envilder-azure-ca-'));
      certificates = await createFakeCertificates(directory);
    });

    afterAll(async () => {
      await rm(directory, { recursive: true, force: true });
    });

    /** Every run gets its own directory and fake vault. */
    async function observe(
      command: readonly string[],
      parityCase: AzureParityCase,
      onTestFinished: TestContext['onTestFinished'],
    ) {
      const workspace = await mkdtemp(join(tmpdir(), 'envilder-azure-'));
      onTestFinished(() => rm(workspace, { recursive: true, force: true }));
      const fake = await startFakeAzure(parityCase.account, certificates);
      onTestFinished(() => fake.close());
      await Promise.all(
        Object.entries(parityCase.files ?? {}).map(([name, content]) =>
          writeFile(join(workspace, name), content),
        ),
      );
      const [program, ...args] = [
        ...command,
        ...parityCase.args,
        '--provider=azure',
        `--vault-url=${fake.vaultUrl}`,
      ];
      const child = spawn(program, args, {
        cwd: workspace,
        // Only a fake identity endpoint can give a token to the child.
        env: {
          PATH: process.env.PATH,
          HOME: workspace,
          AZURE_TOKEN_CREDENTIALS: 'ManagedIdentityCredential',
          IDENTITY_ENDPOINT: fake.identityEndpoint,
          IDENTITY_HEADER: 'fake-identity-header',
          NODE_EXTRA_CA_CERTS: certificates.authority,
          SSL_CERT_FILE: certificates.authority,
          ...parityCase.env,
        },
        stdio: ['ignore', 'pipe', 'pipe'],
      });
      const stdout: Buffer[] = [];
      const stderr: Buffer[] = [];
      child.stdout.on('data', (chunk) => stdout.push(chunk));
      child.stderr.on('data', (chunk) => stderr.push(chunk));
      const status = await new Promise((exited, failed) => {
        child.on('error', failed);
        child.on('close', exited);
      });
      const names = (await readdir(workspace)).sort();
      const files = await Promise.all(
        names.map(async (name) => [
          name,
          await readFile(join(workspace, name), 'utf-8'),
        ]),
      );
      const portless = (chunks: Buffer[]) =>
        Buffer.concat(chunks)
          .toString('utf-8')
          .replaceAll(new URL(fake.vaultUrl).host, '<vault>');
      return {
        status,
        stdout: portless(stdout),
        stderr: portless(stderr),
        files: Object.fromEntries(files),
        writes: fake.writes(),
      };
    }

    it.concurrent.for(AZURE_PARITY_CASES)(
      'Should_BehaveLikeTheNodeCli_When_$name',
      async (parityCase, { onTestFinished }) => {
        // Arrange
        const expected = await observe(
          [process.execPath, NODE_CLI],
          parityCase,
          onTestFinished,
        );

        // Act
        const actual = await observe(
          [resolve(NATIVE_BINARY as string)],
          parityCase,
          onTestFinished,
        );

        // Assert
        expect(actual).toEqual(expected);
      },
      60_000,
    );
  },
);
