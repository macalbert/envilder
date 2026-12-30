import { ENVILDER_CORE_WASM_BASE64 } from './envilderCoreWasm.generated.js';

// `lib` has no DOM types, where TypeScript declares this Node.js global.
declare const WebAssembly: {
  readonly Module: new (bytes: Uint8Array) => object;
  readonly Instance: new (module: object) => { readonly exports: unknown };
};

type Operation = (pointer: number, length: number) => bigint;

type RustCoreOperations = {
  readonly validate_map_file: Operation;
  readonly validate_environment_variable_name: Operation;
  readonly select_provider: Operation;
  readonly read_map_file_config: Operation;
  readonly read_map_file_mappings: Operation;
  readonly resolve_map_file_target: Operation;
  readonly decide_map_file_update: Operation;
  readonly parse_env_file: Operation;
  readonly update_env_file: Operation;
  readonly compare_env_file_keys: Operation;
  readonly check_env_file_values: Operation;
  readonly summarize_env_file_failures: Operation;
  readonly summarize_value_failures: Operation;
  readonly describe_secret_existence: Operation;
  readonly find_overridden_variables: Operation;
  readonly find_case_collisions: Operation;
  readonly find_unsettable_value: Operation;
  readonly resolve_child_exit_code: Operation;
  readonly describe_unresolved_secret: Operation;
  readonly plan_secret_push: Operation;
  readonly format_mask_command: Operation;
  readonly format_log_line: Operation;
  readonly build_validation_report: Operation;
};

type RustCoreExports = RustCoreOperations & {
  readonly memory: { readonly buffer: ArrayBuffer };
  allocate(length: number): number;
  release(pointer: number, length: number): void;
};

let core: RustCoreExports | undefined;

export function callRustCore<Response extends object>(
  operation: keyof RustCoreOperations,
  request: object,
): Response {
  return readResponse(
    exchange(operation, JSON.stringify(request, toWellFormed)),
  );
}

/** For operations that read UTF-16 text: half a surrogate pair survives. */
export function callRustCoreWithExactText<Response extends object>(
  operation: keyof RustCoreOperations,
  request: object,
): Response {
  return readResponse(exchange(operation, JSON.stringify(request)));
}

function readResponse<Response extends object>(json: string): Response {
  const response: Response | { readonly error: string } = JSON.parse(json);
  if ('error' in response) {
    throw new Error(response.error);
  }
  return response;
}

function exchange(
  operation: keyof RustCoreOperations,
  request: string,
): string {
  core ??= loadCore();
  const { memory, allocate, release } = core;

  const input = new TextEncoder().encode(request);
  const inputPointer = allocate(input.length);
  // Read `memory.buffer` again after every call: growing replaces it.
  new Uint8Array(memory.buffer, inputPointer, input.length).set(input);

  const packed = core[operation](inputPointer, input.length);
  const outputPointer = Number(packed >> BigInt(32));
  const outputLength = Number(packed & BigInt(0xffffffff));
  const output = new TextDecoder().decode(
    new Uint8Array(memory.buffer, outputPointer, outputLength),
  );
  release(outputPointer, outputLength);
  return output;
}

/** Rust strings cannot hold half a surrogate pair: it becomes U+FFFD. */
function toWellFormed(_key: string, value: unknown): unknown {
  return typeof value === 'string' ? Buffer.from(value).toString() : value;
}

function loadCore(): RustCoreExports {
  const module = new WebAssembly.Module(
    Buffer.from(ENVILDER_CORE_WASM_BASE64, 'base64'),
  );
  return new WebAssembly.Instance(module).exports as RustCoreExports;
}
