import { createServer, type ServerResponse } from 'node:http';
import type { AddressInfo } from 'node:net';
import { setTimeout as sleep } from 'node:timers/promises';

/** What the fake account answers. Unlisted parameters do not exist. */
export type FakeAccount = {
  readonly parameters?: Readonly<Record<string, string>>;
  readonly denied?: readonly string[];
  readonly expired?: true;
};

export type FakeAws = {
  readonly url: string;
  readonly writes: () => readonly string[];
  readonly close: () => Promise<void>;
};

/** Writes are answered in path order, so both CLIs report them in that order. */
const WRITE_STEP_MILLISECONDS = 100;

type Request = {
  readonly Name?: string;
  readonly Names?: readonly string[];
  readonly Value?: string;
  readonly Type?: string;
  readonly Overwrite?: boolean;
};

const IDENTITY = `<GetCallerIdentityResponse xmlns="https://sts.amazonaws.com/doc/2011-06-15/">
  <GetCallerIdentityResult>
    <Arn>arn:aws:iam::000000000000:user/fake</Arn>
    <UserId>fake-user</UserId>
    <Account>000000000000</Account>
  </GetCallerIdentityResult>
  <ResponseMetadata><RequestId>fake</RequestId></ResponseMetadata>
</GetCallerIdentityResponse>`;

function answer(response: ServerResponse, status: number, body: unknown): void {
  response.writeHead(status, { 'content-type': 'application/x-amz-json-1.1' });
  response.end(JSON.stringify(body));
}

function refuse(response: ServerResponse, code: string, message: string): void {
  answer(response, 400, { __type: code, message });
}

export async function startFakeAws(account: FakeAccount): Promise<FakeAws> {
  const parameters = new Map(Object.entries(account.parameters ?? {}));
  const writes: string[] = [];

  async function handle(
    operation: string,
    request: Request,
    response: ServerResponse,
  ): Promise<void> {
    const names = request.Names ?? [request.Name ?? ''];
    if (account.expired) {
      return refuse(response, 'ExpiredTokenException', 'fake expired token');
    }
    if (names.some((name) => account.denied?.includes(name))) {
      return refuse(response, 'AccessDeniedException', 'fake access denied');
    }
    const found = names
      .filter((name) => parameters.has(name))
      .map((name) => ({ Name: name, Value: parameters.get(name) }));
    if (operation === 'GetParameters') {
      const invalid = names.filter((name) => !parameters.has(name));
      return answer(response, 200, {
        Parameters: found,
        InvalidParameters: invalid,
      });
    }
    if (operation === 'PutParameter') {
      const position = [...names[0]].at(-1)?.charCodeAt(0) ?? 0;
      await sleep((position % 8) * WRITE_STEP_MILLISECONDS);
      writes.push(
        `${names[0]}=${request.Value} ${request.Type} ${request.Overwrite}`,
      );
      return answer(response, 200, { Version: 1 });
    }
    if (found.length === 0) {
      return refuse(response, 'ParameterNotFound', 'fake not found');
    }
    return answer(response, 200, { Parameter: found[0] });
  }

  const server = createServer((incoming, response) => {
    const chunks: Buffer[] = [];
    incoming.on('data', (chunk) => chunks.push(chunk));
    incoming.on('end', () => {
      const target = incoming.headers['x-amz-target'];
      if (typeof target !== 'string') {
        response.writeHead(200, { 'content-type': 'text/xml' });
        response.end(IDENTITY);
        return;
      }
      const request = JSON.parse(Buffer.concat(chunks).toString('utf-8'));
      void handle(target.split('.')[1], request, response);
    });
  });
  await new Promise<void>((listening) =>
    server.listen(0, '127.0.0.1', listening),
  );
  const { port } = server.address() as AddressInfo;

  return {
    url: `http://127.0.0.1:${port}`,
    writes: () => [...writes].sort(),
    close: () =>
      new Promise((closed) => {
        server.closeAllConnections();
        server.close(() => closed());
      }),
  };
}
