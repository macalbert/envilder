import { execFile } from 'node:child_process';
import { readFile, writeFile } from 'node:fs/promises';
import { createServer, type ServerResponse } from 'node:http';
import { createServer as createSecureServer } from 'node:https';
import type { AddressInfo, Server } from 'node:net';
import { join } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { promisify } from 'node:util';

/** The vault must be a subdomain of the resource its challenge asks for. */
export const FAKE_VAULT_HOST = 'fake.vault.localhost';

/** What the fake vault answers. Unlisted secrets do not exist. */
export type FakeVaultAccount = {
  readonly secrets?: Readonly<Record<string, string>>;
  readonly disabled?: readonly string[];
  readonly denied?: readonly string[];
};

export type FakeCertificates = {
  readonly authority: string;
  readonly key: Buffer;
  readonly certificate: Buffer;
};

export type FakeAzure = {
  readonly vaultUrl: string;
  readonly identityEndpoint: string;
  readonly writes: () => readonly string[];
  readonly close: () => Promise<void>;
};

/** Writes are answered in name order, so both CLIs report them in that order. */
const WRITE_STEP_MILLISECONDS = 100;
const CHALLENGE =
  'Bearer authorization="https://login.microsoftonline.com/fake-tenant", resource="https://vault.localhost"';

const openssl = (...args: readonly string[]) =>
  promisify(execFile)('openssl', [...args]);

/** A throwaway authority and the certificate of the fake vault. */
export async function createFakeCertificates(
  directory: string,
): Promise<FakeCertificates> {
  const at = (name: string) => join(directory, name);
  await writeFile(
    at('leaf.ext'),
    `subjectAltName=DNS:${FAKE_VAULT_HOST}\nbasicConstraints=CA:FALSE\nextendedKeyUsage=serverAuth\n`,
  );
  await openssl(
    ...['req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-days', '1'],
    ...['-subj', '/CN=Fake Authority'],
    ...['-keyout', at('ca.key'), '-out', at('ca.pem')],
  );
  await openssl(
    ...['req', '-newkey', 'rsa:2048', '-nodes', '-subj', '/CN=fake vault'],
    ...['-keyout', at('leaf.key'), '-out', at('leaf.csr')],
  );
  await openssl(
    ...['x509', '-req', '-in', at('leaf.csr'), '-days', '1'],
    ...['-CA', at('ca.pem'), '-CAkey', at('ca.key'), '-CAcreateserial'],
    ...['-extfile', at('leaf.ext'), '-out', at('leaf.pem')],
  );
  return {
    authority: at('ca.pem'),
    key: await readFile(at('leaf.key')),
    certificate: await readFile(at('leaf.pem')),
  };
}

function answer(response: ServerResponse, status: number, body: unknown): void {
  response.writeHead(status, { 'content-type': 'application/json' });
  response.end(JSON.stringify(body));
}

function refuse(
  response: ServerResponse,
  status: number,
  code: string,
  message: string,
): void {
  answer(response, status, { error: { code, message } });
}

async function listen(server: Server): Promise<number> {
  await new Promise<void>((listening) =>
    server.listen(0, '127.0.0.1', listening),
  );
  return (server.address() as AddressInfo).port;
}

export async function startFakeAzure(
  account: FakeVaultAccount,
  certificates: FakeCertificates,
): Promise<FakeAzure> {
  const secrets = new Map(Object.entries(account.secrets ?? {}));
  const writes: string[] = [];
  let vaultUrl = '';
  const properties = (name: string) => ({
    id: `${vaultUrl}/secrets/${name}`,
    attributes: { enabled: !account.disabled?.includes(name) },
  });

  async function handle(
    method: string,
    name: string,
    body: string,
    response: ServerResponse,
  ): Promise<void> {
    if (account.denied?.includes(name)) {
      return refuse(response, 403, 'Forbidden', 'fake access denied');
    }
    if (method === 'PUT') {
      const position = name.at(-1)?.charCodeAt(0) ?? 0;
      await sleep((position % 8) * WRITE_STEP_MILLISECONDS);
      const { value } = JSON.parse(body);
      writes.push(`${name}=${value}`);
      return answer(response, 200, { ...properties(name), value });
    }
    if (name === '') {
      return answer(response, 200, {
        value: [...secrets.keys()].map(properties),
        nextLink: null,
      });
    }
    if (!secrets.has(name)) {
      return refuse(response, 404, 'SecretNotFound', 'fake not found');
    }
    return answer(response, 200, {
      ...properties(name),
      value: secrets.get(name),
    });
  }

  const vault = createSecureServer(
    { key: certificates.key, cert: certificates.certificate },
    (incoming, response) => {
      const chunks: Buffer[] = [];
      incoming.on('data', (chunk) => chunks.push(chunk));
      incoming.on('end', () => {
        if (!incoming.headers.authorization) {
          response.writeHead(401, { 'www-authenticate': CHALLENGE });
          response.end();
          return;
        }
        const { pathname } = new URL(incoming.url ?? '/', vaultUrl);
        const name = pathname.split('/')[2] ?? '';
        const body = Buffer.concat(chunks).toString('utf-8');
        void handle(incoming.method ?? 'GET', name, body, response);
      });
    },
  );
  const identity = createServer((_incoming, response) => {
    answer(response, 200, {
      access_token: 'fake-access-token',
      expires_on: String(Math.floor(Date.now() / 1000) + 3600),
      resource: 'https://vault.localhost',
      token_type: 'Bearer',
    });
  });
  vaultUrl = `https://${FAKE_VAULT_HOST}:${await listen(vault)}`;
  const identityPort = await listen(identity);

  return {
    vaultUrl,
    identityEndpoint: `http://127.0.0.1:${identityPort}/msi/token`,
    writes: () => [...writes].sort(),
    close: async () => {
      for (const server of [vault, identity]) {
        server.closeAllConnections();
        await new Promise((closed) => server.close(closed));
      }
    },
  };
}
