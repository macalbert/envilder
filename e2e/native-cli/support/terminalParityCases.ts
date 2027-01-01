export const TYPED_VALUE = 'fake-typed-value';

export type TerminalParityCase = {
  readonly name: string;
  readonly keys: string | Uint8Array;
  readonly status: number;
  readonly writes: readonly string[];
};

const PUSHED = [`/fake/new-1=${TYPED_VALUE} SecureString true`];

export const TERMINAL_PARITY_CASES: readonly TerminalParityCase[] = [
  {
    name: 'TheValueIsTyped',
    keys: `${TYPED_VALUE}\r`,
    status: 0,
    writes: PUSHED,
  },
  {
    name: 'TheTypedValueIsCorrected',
    keys: `wrong\u0015${TYPED_VALUE}é\u007f\u001b[D\r`,
    status: 0,
    writes: PUSHED,
  },
  { name: 'NothingIsTyped', keys: '\r', status: 1, writes: [] },
  {
    name: 'SeveralLinesArePasted',
    keys: `${TYPED_VALUE}\r${TYPED_VALUE}\r`,
    status: 1,
    writes: [],
  },
  {
    name: 'APasteEndsInTheMiddleOfACharacter',
    keys: Buffer.concat([
      Buffer.from(`${TYPED_VALUE}\r`),
      Buffer.from('é').subarray(0, 1),
    ]),
    status: 1,
    writes: [],
  },
  {
    name: 'TheQuestionIsCancelledAfterEnter',
    keys: `${TYPED_VALUE}\r\u0003`,
    status: 130,
    writes: [],
  },
  {
    name: 'TheQuestionIsCancelled',
    keys: `${TYPED_VALUE}\u0003`,
    status: 130,
    writes: [],
  },
];
