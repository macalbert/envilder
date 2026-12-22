# 🏗️ Envilder Architecture

## Overview

Envilder is built using **Hexagonal Architecture** (Ports & Adapters) and **Clean Architecture** principles.
The goal is a codebase that is **predictable, testable, modular, and easy to extend**
(new providers, new use-cases, new infrastructures).

Envilder stays fully decoupled thanks to:

* Clear **ports**
* A focused **Application Layer**
* A pure **Domain**
* Infrastructure injected through **DI**

---

## 📐 Architecture Diagram

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../diagrams/architecture-dark.svg">
  <img src="../diagrams/architecture-light.svg" alt="The CLI and the GitHub Action use the shared InversifyJS container, which invokes DispatchActionCommandHandler. It routes to PullSecretsToEnv, PushEnvToSecrets or PushSingle. All three use the domain ports and entities. Ports, entities and domain errors belong to the core domain. The infrastructure adapters AwsSsmSecretProvider, AzureKeyVaultSecretProvider, FileVariableStore and ConsoleLogger implement the ports.">
</picture>

---

## 🎯 Layer Responsibilities

### 1. Presenters

Entry points: CLI + GitHub Action + DI setup.

Responsibilities:

* Parse user input
* Bootstrap DI
* Invoke the application layer
* Handle top-level errors and exit codes

---

### 2. Application Layer

Business orchestration. No domain rules. No infrastructure.

Responsibilities:

* Execute use-cases
* Validate commands
* Coordinate domain + ports
* Route actions

Handlers:

* `DispatchActionCommandHandler`
* `PullSecretsToEnvCommandHandler`
* `PushEnvToSecretsCommandHandler`
* `PushSingleCommandHandler`

---

### 3. Domain Layer

Pure business logic. No external dependencies.

Contains:

* Entities and Value Objects
* Domain Errors
* Ports (interfaces)
* Core domain rules

---

### 4. Infrastructure Layer

External system adapters behind ports.

Responsibilities:

* Implement ports
* AWS SSM interaction
* Azure Key Vault interaction
* File system access
* Logging and technical concerns

Components:

* `AwsSsmSecretProvider`
* `AzureKeyVaultSecretProvider`
* `FileVariableStore`
* `ConsoleLogger`

---

## 🧩 Runtime SDKs

Envilder runtime SDKs are **independent implementations** that load secrets directly into application
code at startup. They share the same map-file format as the CLI but have no code dependency on the
TypeScript core.

### SDK Architecture (.NET)

```txt
src/sdks/dotnet/
├── Domain/              ← Ports (ISecretProvider), value objects (MapFileConfig, EnvilderOptions)
├── Application/         ← MapFileParser, EnvilderClient
└── Infrastructure/      ← SecretProviderFactory, AWS/Azure adapters, IConfiguration + DI extensions
```

**Key differences from the TypeScript core:**

* No DI framework: lightweight factory pattern (`SecretProviderFactory.Create()`)
* Pull-only: SDKs do not support push mode
* Silent by default: no logging unless the consumer configures it
* `IConfiguration` integration: secrets can be bound to .NET configuration sections
* `IServiceCollection` integration: one-line DI registration via `services.AddEnvilder()`

**Data flow (SDK):**

1. Consumer calls `MapFileParser.Parse(json)` → extracts `$config` + mappings
2. `SecretProviderFactory.Create(config)` → selects AWS or Azure adapter
3. `EnvilderClient.ResolveSecretsAsync(mapFile)` → resolves each mapping via `ISecretProvider`
4. Secrets are available via `IConfiguration`, `IDictionary`, or injected into `Environment`

### SDK Architecture (Python)

```txt
src/sdks/python/envilder/
├── domain/              ← Ports (ISecretProvider protocol), value objects (MapFileConfig, EnvilderOptions)
├── application/         ← MapFileParser, EnvilderClient
└── infrastructure/      ← SecretProviderFactory, AwsSsmSecretProvider, AzureKeyVaultSecretProvider
```

**Key differences from the .NET SDK:**

* Synchronous API: uses `boto3` natively (no async/await)
* Protocol-based ports: Python `Protocol` instead of .NET interfaces
* Factory pattern: `SecretProviderFactory.create(config, options)` with optional runtime overrides
* `inject_into_environment()`: sets secrets directly into `os.environ`
* Strict typing: `py.typed` marker, mypy strict mode

**Data flow (SDK):**

1. Consumer calls `MapFileParser().parse(json)` → extracts `$config` + mappings
2. `SecretProviderFactory.create(config)` → selects AWS or Azure adapter
3. `EnvilderClient(provider).resolve_secrets(map_file)` → resolves each mapping via `ISecretProvider`
4. Secrets are available via `dict[str, str]` or injected into `os.environ`

---

## 🔄 Data Flow: Pull Operation

### AWS SSM Path (flow)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../diagrams/pull-aws-dark.svg">
  <img src="../diagrams/pull-aws-light.svg" alt="The user runs envilder. The CLI or GitHub Action dispatches to PullSecretsToEnvCommandHandler, which reads the mapping and the existing .env, gets each mapped secret from AWS SSM, saves the updated .env and reports success.">
</picture>

<details>
<summary>Steps in text: pull with AWS SSM</summary>

1. The user runs `envilder --map=map.json --envfile=.env`.
2. The CLI, or the GitHub Action when `env-file` is set and `command` is not, calls `handleCommand(command)` on `DispatchActionCommandHandler`.
3. The dispatcher calls `handle(PullSecretsToEnvCommand)` on `PullSecretsToEnvCommandHandler`.
4. The handler calls `getMapping(map.json)` on `FileVariableStore` and receives `{"DB_URL": "/app/db-url"}`.
5. The handler calls `getEnvironment(.env)` on `FileVariableStore` and receives the existing variables.
6. For each mapping, the handler calls `getSecret("/app/db-url")` on `AwsSsmSecretProvider`, which sends `GetParameter(Name="/app/db-url")` to AWS SSM and returns the secret value.
7. The handler builds the updated variables and calls `saveEnvironment(.env, vars)` on `FileVariableStore`.
8. Success returns through the dispatcher and the CLI, and the user sees that the secrets were pulled.

</details>

### Azure Key Vault Path (flow)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../diagrams/pull-azure-dark.svg">
  <img src="../diagrams/pull-azure-light.svg" alt="The user runs envilder. The CLI or GitHub Action dispatches to PullSecretsToEnvCommandHandler, which reads the mapping and the existing .env, gets each mapped secret from Azure Key Vault, saves the updated .env and reports success.">
</picture>

<details>
<summary>Steps in text: pull with Azure Key Vault</summary>

1. The user runs `envilder --map=map.json --envfile=.env`, where `$config` in `map.json` sets `provider` to `azure` and `vaultUrl` to the vault URL. Without `provider`, envilder uses AWS SSM.
2. The CLI, or the GitHub Action when `env-file` is set and `command` is not, calls `handleCommand(command)` on `DispatchActionCommandHandler`.
3. The dispatcher calls `handle(PullSecretsToEnvCommand)` on `PullSecretsToEnvCommandHandler`.
4. The handler calls `getMapping(map.json)` on `FileVariableStore` and receives `{"DB_URL": "app-db-url"}`.
5. The handler calls `getEnvironment(.env)` on `FileVariableStore` and receives the existing variables.
6. For each mapping, the handler calls `getSecret("app-db-url")` on `AzureKeyVaultSecretProvider`, which sends `SecretClient.getSecret("app-db-url")` to Azure Key Vault and returns the secret value. If different paths resolve to the same Key Vault name, the pull fails with `SecretsFetchError` and does not write `.env`.
7. The handler builds the updated variables and calls `saveEnvironment(.env, vars)` on `FileVariableStore`.
8. Success returns through the dispatcher and the CLI, and the user sees that the secrets were pulled.

</details>

---

## 🔄 Data Flow: Push Operation

### AWS SSM Path

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../diagrams/push-aws-dark.svg">
  <img src="../diagrams/push-aws-light.svg" alt="The user runs envilder --push. The CLI dispatches to PushEnvToSecretsCommandHandler, which reads the mapping and the .env, writes each unique secret to AWS SSM and reports success.">
</picture>

<details>
<summary>Steps in text: push with AWS SSM</summary>

1. The user runs `envilder --push --map=map.json --envfile=.env`.
2. The CLI calls `handleCommand(command)` on `DispatchActionCommandHandler`.
3. The dispatcher calls `handle(PushEnvToSecretsCommand)` on `PushEnvToSecretsCommandHandler`.
4. The handler calls `getMapping(map.json)` on `FileVariableStore` and receives `{"DB_URL": "/app/db-url"}`.
5. The handler calls `getEnvironment(.env)` on `FileVariableStore` and receives `{"DB_URL": "postgresql://..."}`.
6. The handler skips mappings whose variable is not in `.env`, and stops with an error before any write if two mappings use the same path with different values.
7. For each remaining unique path, the handler calls `setSecret("/app/db-url", "postgresql://...")` on `AwsSsmSecretProvider`, which sends `PutParameter(Name="/app/db-url", Value="...", Type="SecureString", Overwrite=true)` to AWS SSM.
8. Success returns through the dispatcher and the CLI, and the user sees that the secrets were pushed.

</details>

### Azure Key Vault Path

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../diagrams/push-azure-dark.svg">
  <img src="../diagrams/push-azure-light.svg" alt="The user runs envilder --push. The CLI dispatches to PushEnvToSecretsCommandHandler, which reads the mapping and the .env, writes each unique secret to Azure Key Vault and reports success.">
</picture>

<details>
<summary>Steps in text: push with Azure Key Vault</summary>

1. The user runs `envilder --push --map=map.json --envfile=.env`, where `$config` in `map.json` sets `provider` to `azure` and `vaultUrl` to the vault URL. Without `provider`, envilder uses AWS SSM.
2. The CLI calls `handleCommand(command)` on `DispatchActionCommandHandler`.
3. The dispatcher calls `handle(PushEnvToSecretsCommand)` on `PushEnvToSecretsCommandHandler`.
4. The handler calls `getMapping(map.json)` on `FileVariableStore` and receives `{"DB_URL": "app-db-url"}`.
5. The handler calls `getEnvironment(.env)` on `FileVariableStore` and receives `{"DB_URL": "postgresql://..."}`.
6. The handler skips mappings whose variable is not in `.env`, and stops with an error before any write if two mappings use the same path with different values. Different paths that resolve to the same Key Vault name, such as `/app/db` and `app-db`, pass this check and fail in step 7, when other secrets may already be written.
7. For each remaining unique path, the handler calls `setSecret("app-db-url", "postgresql://...")` on `AzureKeyVaultSecretProvider`, which sends `SecretClient.setSecret("app-db-url", "postgresql://...")` to Azure Key Vault.
8. Success returns through the dispatcher and the CLI, and the user sees that the secrets were pushed.

</details>

---

## 🧩 Dependency Injection

```ts
// apps/shared/ContainerConfiguration.ts
function configureInfrastructureServices(
  container: Container,
  config: MapFileConfig = {},
) {
  container.bind(TYPES.ILogger).to(ConsoleLogger);
  container.bind(TYPES.IVariableStore).to(FileVariableStore);

  // Provider selection via config: 'aws' (default) or 'azure'
  // config comes from $config in the map file, overridden by CLI flags
  const provider = config.provider?.toLowerCase() || 'aws';
  if (provider === 'azure') {
    const client = new SecretClient(config.vaultUrl, new DefaultAzureCredential());
    container.bind(TYPES.ISecretProvider)
      .toConstantValue(new AzureKeyVaultSecretProvider(client));
  } else {
    const ssm = config.profile
      ? new SSM({ credentials: fromIni({ profile: config.profile }) })
      : new SSM();
    container.bind(TYPES.ISecretProvider)
      .toConstantValue(new AwsSsmSecretProvider(ssm));
  }
}

function configureApplicationServices(container: Container) {
  container.bind(TYPES.DispatchActionCommandHandler)
    .to(DispatchActionCommandHandler).inTransientScope();
  container.bind(TYPES.PullSecretsToEnvCommandHandler)
    .to(PullSecretsToEnvCommandHandler).inTransientScope();
  container.bind(TYPES.PushEnvToSecretsCommandHandler)
    .to(PushEnvToSecretsCommandHandler).inTransientScope();
  container.bind(TYPES.PushSingleCommandHandler)
    .to(PushSingleCommandHandler).inTransientScope();
}
```

**Benefits:**

* Easy to test using mocks
* Infrastructure can be swapped without touching the app or domain
* Dependencies are explicitly declared

---

## 🧪 Testing Strategy

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../diagrams/testing-strategy-dark.svg">
  <img src="../diagrams/testing-strategy-light.svg" alt="Unit tests (command handlers, domain entities, infrastructure) lead to integration tests (AWS SSM and FileSystem), which lead to E2E tests (CLI with LocalStack and GitHub Action with LocalStack).">
</picture>

---

## 🔌 Extension Points

### Adding a New Secret Provider

Envilder already supports AWS SSM and Azure Key Vault. To add another provider
(e.g., HashiCorp Vault), implement the `ISecretProvider` interface:

```ts
interface ISecretProvider {
  getSecret(name: string): Promise<string | undefined>;
  setSecret(name: string, value: string): Promise<void>;
}
```

```ts
@injectable()
class HashiCorpVaultProvider implements ISecretProvider {
  async getSecret(name: string): Promise<string | undefined> {}
  async setSecret(name: string, value: string): Promise<void> {}
}
```

Then add a new case in `configureInfrastructureServices()` in `ContainerConfiguration.ts`:

```ts
if (provider === 'vault') {
  container.bind(TYPES.ISecretProvider).to(HashiCorpVaultProvider);
}
```

No changes required to application or domain layers.

---

## 🎨 Design Patterns Used

| Pattern                    | Purpose                |
| -------------------------- | ---------------------- |
| **Clean Architecture** | Layered design with ports and adapters |
| **Dependency Injection**   | Loose coupling         |
| **Command Pattern**        | Encapsulate actions    |
| **Handler Pattern**        | Execute use-cases      |
| **Repository Pattern**     | Abstract data stores   |
| **Value Object**           | Immutable domain data  |
| **Factory Method**         | Create domain commands |

---

## 📁 Project Structure

```text
src/
├── apps/                         
│   ├── cli/                      
│   │   ├── Cli.ts                
│   │   └── Startup.ts            
│   └── gha/                      
│       ├── GitHubAction.ts       
│       ├── Startup.ts            
│       └── index.ts              
│
├── envilder/                     
│   ├── application/              
│   ├── domain/                   
│   └── infrastructure/           
│
└── types.ts                      
```

---

## 🚀 Future Architecture Considerations

* Plugin system for custom secret providers
* Event publishing for notifications/webhooks

---

**Last Updated**: March 2026
**Maintainer**: Marçal Albert ([@macalbert](https://github.com/macalbert))
