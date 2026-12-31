import type {
  IMapFileValidator,
  MapFileValidationContext,
  MapFileViolation,
} from '../../domain/ports/IMapFileValidator.js';
import { callRustCore } from './RustCore.js';

export class RustMapFileValidator implements IMapFileValidator {
  validate(
    content: string,
    mapPath: string,
    context: MapFileValidationContext,
  ): MapFileViolation[] {
    const { provider, profile, vaultUrl } = context.overrides;
    const { violations } = callRustCore<{ violations: MapFileViolation[] }>(
      'validate_map_file',
      {
        mapPath,
        content,
        overrides: { provider, profile, vaultUrl },
        supportedProviders: context.supportedProviders,
      },
    );
    return violations;
  }
}
