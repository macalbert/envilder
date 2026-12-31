import { StringDecoder } from 'node:string_decoder';
import { InvalidArgumentError } from '../../../core/domain/errors/DomainErrors.js';
import { SilentExitError } from '../errors/SilentExitError.js';
import { HiddenLine, type HiddenLineOutcome } from './HiddenLine.js';

const INTERRUPTED = 130;
const PASTE_GAP_MS = 100;

type TerminalInput = NodeJS.ReadableStream & {
  setRawMode(isRaw: boolean): unknown;
};

type PromptStreams = {
  readonly input: TerminalInput;
  readonly output: NodeJS.WritableStream;
};

type RequestedSecret = {
  readonly key: string;
  readonly secretPath: string;
  readonly mapFile?: string;
};

type PromptHost = {
  readonly stdin: { readonly isTTY?: boolean };
  readonly stderr: { readonly isTTY?: boolean };
  readonly env: NodeJS.ProcessEnv;
};

/** Some CI runners attach a terminal that nobody answers. */
export function canAskForValue({ stdin, stderr, env }: PromptHost): boolean {
  return Boolean(stdin.isTTY) && Boolean(stderr.isTTY) && !env.CI;
}

function readHiddenLine(input: TerminalInput): Promise<HiddenLineOutcome> {
  const line = new HiddenLine();
  const decoder = new StringDecoder('utf8');
  input.setRawMode(true);
  return new Promise((resolve) => {
    let pasteTimer: NodeJS.Timeout | undefined;

    const close = (outcome: HiddenLineOutcome) => {
      clearTimeout(pasteTimer);
      input.removeListener('data', onData);
      input.removeListener('end', finish);
      input.removeListener('error', cancel);
      input.setRawMode(false);
      input.pause();
      resolve(outcome);
    };

    const cancel = () => close({ kind: 'cancelled' });

    const finish = () => {
      line.feed(decoder.end());
      close(line.outcome ?? { kind: 'cancelled' });
    };

    const onData = (chunk: Buffer) => {
      line.feed(decoder.write(chunk));
      if (line.outcome?.kind === 'cancelled') {
        finish();
        return;
      }
      if (line.outcome) {
        clearTimeout(pasteTimer);
        pasteTimer = setTimeout(finish, PASTE_GAP_MS);
      }
    };

    input.on('data', onData);
    input.on('end', finish);
    input.on('error', cancel);
  });
}

function multipleLinesMessage({
  key,
  secretPath,
  mapFile = 'your map file',
}: RequestedSecret): string {
  return [
    'The value has more than one line. Nothing was pushed. To push it:',
    `  1. Make sure ${mapFile} has the entry "${key}": "${secretPath}".`,
    `  2. Add ${key} to your .env file, with the value in double quotes.`,
    '  3. Run envilder --push with the same options, without --key and --secret-path.',
  ].join('\n');
}

export async function askHiddenValue(
  secret: RequestedSecret,
  { input, output }: PromptStreams,
): Promise<string> {
  const reading = readHiddenLine(input);
  output.write(`Value for ${secret.key} (hidden): `);
  const outcome = await reading;
  output.write('\n');

  switch (outcome.kind) {
    case 'value':
      return outcome.value;
    case 'empty':
      throw new InvalidArgumentError(
        'No value was entered. Nothing was pushed.',
      );
    case 'multipleLines':
      throw new InvalidArgumentError(multipleLinesMessage(secret));
    case 'cancelled':
      output.write('Cancelled. Nothing was pushed.\n');
      throw new SilentExitError(INTERRUPTED);
  }
}
