import type {
  ISecretPushPlanner,
  SecretPushPlan,
} from '../../domain/ports/ISecretPushPlanner.js';
import { callRustCoreWithExactText } from './RustCore.js';

export class RustSecretPushPlanner implements ISecretPushPlanner {
  plan(
    mappings: Readonly<Record<string, string>>,
    variables: Readonly<Record<string, string>>,
  ): SecretPushPlan {
    return callRustCoreWithExactText('plan_secret_push', {
      variables: Object.entries(mappings).map(([name, path]) => ({
        name,
        path,
        value: variables[name],
      })),
    });
  }
}
