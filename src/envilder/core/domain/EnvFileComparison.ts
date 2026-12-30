/** One `KEY=value` assignment of an env file, in file order. */
export type EnvFileEntry = {
  readonly key: string;
  readonly value: string;
};

/** A key assigned more than once in the env file. */
export type EnvFileDuplicate = {
  readonly key: string;
  readonly count: number;
};

/**
 * How the keys of an env file line up with the variables a map file declares:
 *
 * - `present`: declared in the map file and in the env file.
 * - `missing`: declared in the map file, absent from the env file. Fails.
 * - `undeclared`: only in the env file. A warning; it never fails.
 * - `duplicates`: assigned more than once in the env file. Fails.
 *
 * `KEY=` counts as present. Keys compare case-sensitively. No value is kept.
 */
export type EnvFileKeyComparison = {
  readonly present: readonly string[];
  readonly missing: readonly string[];
  readonly undeclared: readonly string[];
  readonly duplicates: readonly EnvFileDuplicate[];
};

/**
 * The outcome of comparing one declared variable's local value with its
 * remote value. `unreadable` means the remote value could not be read, with
 * the provider's `reason`; it never carries either value.
 */
export type EnvValueStatus = 'matches' | 'differs' | 'unreadable';

export type EnvValueCheck = {
  readonly variable: string;
  readonly path: string;
  readonly status: EnvValueStatus;
  readonly reason?: string;
};

/** What reading a variable from the provider gave. */
export type RemoteReading = {
  readonly variable: string;
  readonly path: string;
  readonly remote:
    | { readonly status: 'read'; readonly value: string }
    | { readonly status: 'absent' }
    | { readonly status: 'failed'; readonly reason: string };
};
