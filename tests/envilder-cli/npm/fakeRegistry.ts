import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { join } from 'node:path';

export type PackedPackage = {
  readonly directory: string;
  readonly tarball: string;
};

type Registry = { readonly url: string; readonly close: () => void };

/** Serves the packed packages as the npm registry would, on this machine. */
export async function startFakeRegistry(
  packages: readonly PackedPackage[],
): Promise<Registry> {
  const documents = new Map<string, unknown>();
  const tarballs = new Map<string, Buffer>();
  const server = createServer((request, response) => {
    const path = decodeURIComponent(request.url ?? '').slice(1);
    const tarball = tarballs.get(path);
    if (tarball) {
      response.end(tarball);
      return;
    }
    const document = documents.get(path);
    response.statusCode = document ? 200 : 404;
    response.setHeader('content-type', 'application/json');
    response.end(JSON.stringify(document ?? { error: 'Not found' }));
  });
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const url = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;

  for (const [index, { directory, tarball }] of packages.entries()) {
    const manifest = JSON.parse(
      readFileSync(join(directory, 'package.json'), 'utf-8'),
    );
    const content = readFileSync(tarball);
    const file = `tarballs/${index}.tgz`;
    tarballs.set(file, content);
    documents.set(manifest.name, {
      name: manifest.name,
      'dist-tags': { latest: manifest.version },
      time: { [manifest.version]: '2020-01-01T00:00:00.000Z' },
      versions: {
        [manifest.version]: {
          ...manifest,
          dist: {
            tarball: `${url}/${file}`,
            integrity: `sha512-${createHash('sha512').update(content).digest('base64')}`,
          },
        },
      },
    });
  }
  return {
    url,
    close: () => {
      server.closeAllConnections();
      server.close();
    },
  };
}
