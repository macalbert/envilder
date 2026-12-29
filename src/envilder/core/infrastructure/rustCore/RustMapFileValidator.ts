import type {
  IMapFileValidator,
  MapFileValidationContext,
  MapFileViolation,
} from '../../domain/ports/IMapFileValidator.js';
import { ENVILDER_CORE_WASM_BASE64 } from './envilderCoreWasm.generated.js';

/** The part of the Node.js global this file uses: `lib` has no DOM types. */
declare const WebAssembly: {
  readonly Module: new (bytes: Uint8Array) => object;
  readonly Instance: new (module: object) => { readonly exports: unknown };
};

/** What `src/envilder-core` exports: see its `infrastructure/wasm` module. */
type EnvilderCoreExports = {
  readonly memory: { readonly buffer: ArrayBuffer };
  allocate(length: number): number;
  release(pointer: number, length: number): void;
  validate_map_file(pointer: number, length: number): bigint;
};

type ValidationResponse =
  | { readonly violations: MapFileViolation[] }
  | { readonly error: string };

/** Checks map files with the rules of the shared Rust core. */
export class RustMapFileValidator implements IMapFileValidator {
  private core: EnvilderCoreExports | undefined;

  validate(
    content: string,
    mapPath: string,
    context: MapFileValidationContext,
  ): MapFileViolation[] {
    const { provider, profile, vaultUrl } = context.overrides;
    const response: ValidationResponse = JSON.parse(
      this.call(
        JSON.stringify({
          mapPath,
          content,
          overrides: { provider, profile, vaultUrl },
          supportedProviders: context.supportedProviders,
        }),
      ),
    );
    if ('error' in response) {
      throw new Error(response.error);
    }
    return response.violations;
  }

  private call(request: string): string {
    this.core ??= loadCore();
    const { memory, allocate, release, validate_map_file } = this.core;

    const input = new TextEncoder().encode(request);
    const inputPointer = allocate(input.length);
    // Read `memory.buffer` again after every call: growing replaces it.
    new Uint8Array(memory.buffer, inputPointer, input.length).set(input);

    const packed = validate_map_file(inputPointer, input.length);
    const outputPointer = Number(packed >> BigInt(32));
    const outputLength = Number(packed & BigInt(0xffffffff));
    const output = new TextDecoder().decode(
      new Uint8Array(memory.buffer, outputPointer, outputLength),
    );
    release(outputPointer, outputLength);
    return output;
  }
}

function loadCore(): EnvilderCoreExports {
  const module = new WebAssembly.Module(
    Buffer.from(ENVILDER_CORE_WASM_BASE64, 'base64'),
  );
  return new WebAssembly.Instance(module).exports as EnvilderCoreExports;
}
