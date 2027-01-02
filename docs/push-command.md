# Envilder: Push Command

## Overview

The push command uploads environment variables from a local `.env` file to your cloud provider (AWS SSM Parameter Store
or Azure Key Vault) using a mapping file.

![The command envilder --push copies the values of a .env file to AWS, and envilder validate --envfile=.env confirms that AWS has the same values.](https://files.envilder.com/envilder-cli-push-env-v2.gif)

**Before you start:** [install Envilder and sign in to your cloud](requirements-installation.md), and have a map file
with the path of each variable.

## Usage

```bash
# Zero-config: uses envilder.json and .env by default
envilder --push
```

With explicit paths:

```bash
envilder --push --envfile=.env --map=envilder.json
```

### With AWS Profile

```bash
envilder --push --envfile=.env.prod --map=envilder.json --profile=prod-account
```

## Mapping File Example (`envilder.json`)

> 📖 See [Mapping File Format](../README.md#️-mapping-file-format) for the full reference on `$config` and provider options.

### AWS SSM (default)

```json
{
  "API_KEY": "/myapp/api/key",
  "DB_PASSWORD": "/myapp/db/password"
}
```

### Azure Key Vault (via `$config`)

Add `$config` to your map file to target Azure Key Vault:

```json
{
  "$config": {
    "provider": "azure",
    "vaultUrl": "https://my-vault.vault.azure.net"
  },
  "API_KEY": "myapp-prod-api-key",
  "DB_PASSWORD": "myapp-prod-db-password"
}
```

> CLI flags (`--provider`, `--vault-url`, `--profile`) override `$config` values in the map file.

## .env File Example

```dotenv
API_KEY=abc123
DB_PASSWORD=secret456
```

## What Happens

- Each variable found in both `.env` and mapping file is pushed to the corresponding secret path.
- A secret that already has a value gets the new one, without asking first.
- In AWS, each secret is stored as an encrypted `SecureString` parameter.
- Pushing a `.env` file does not change any local file. A [single variable push](#single-variable-push) also updates the
  map file.
- Use `--provider=azure` or `$config.provider` in the map file to push to Azure Key Vault instead of AWS SSM.
- Use the `--vault-url` flag or `$config.vaultUrl` for the Azure Key Vault URL.
- Use the `--profile` flag for different AWS accounts (AWS only).

> **Permissions:** Your cloud identity must have write access to secrets.
> See [Set Up IAM Permissions](requirements-installation.md#4-set-up-iam-permissions) for AWS and Azure setup.

## Push Mode

Sync your local `.env` variables to your cloud provider using a mapping file and mapping JSON.

### How File-Based Push Works

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./diagrams/push-mode-dark.svg">
  <img src="./diagrams/push-mode-light.svg" alt="The .env file provides variables and values, the mapping file provides secret paths and the cloud credentials give access. Envilder writes to AWS SSM or Azure Key Vault.">
</picture>

**Example:**
If your `.env` file contains:

```text
API_KEY=abc123
DB_PASSWORD=secret456
```

And your `envilder.json` file contains:

```json
{
  "API_KEY": "/myapp/api/key",
  "DB_PASSWORD": "/myapp/db/password"
}
```

Running this command (uses `envilder.json` and `.env` by default):

```bash
envilder --push
```

Or with explicit paths:

```bash
envilder --push --envfile=.env --map=envilder.json
```

Will push:

- Value `abc123` to SSM path `/myapp/api/key`
- Value `secret456` to SSM path `/myapp/db/password`

### Single Variable Push

Push a single environment variable directly to your cloud provider without using a `.env` file.

<details>
<summary>🎥 How to store your first secret in AWS</summary>

![The envilder command with --key and --secret-path asks for the value, stores it in AWS and creates envilder.json. Then the app starts with that secret.](https://files.envilder.com/envilder-cli-start-aws-v2.gif)

</details>

<details>
<summary>🎥 How to store your first secret in Azure</summary>

![The envilder command with --key, --secret-path, --provider=azure and --vault-url asks for the value, stores it in Azure Key Vault and creates envilder.json. Then the app starts with that secret.](https://files.envilder.com/envilder-cli-start-azure-v2.gif)

Sign in with `az login` first. In PowerShell, write the command on one line, without the `\`. Key Vault names cannot
contain `/`, so Envilder stores `/my-app/api-key` as `my-app-api-key`.

</details>

<details>
<summary>🎥 How to add a secret to your project</summary>

![The envilder command stores DB_PASSWORD in AWS and adds it to envilder.json. With --no-map-update another value is stored without changing that file.](https://files.envilder.com/envilder-cli-add-secret-v2.gif)

A normal push stores the secret and adds it to `envilder.json`. The last step is the exception: with `--no-map-update`
the value is only stored. That step uses `--value` with a test value; leave it out for a real secret, and Envilder asks
for it.

</details>

> **Provider resolution:** If the map file (`--map`, or `envilder.json` in the current directory)
> exists, its `$config` section (`provider`, `vaultUrl`, `profile`) is read and applied so the
> single push targets the same provider as the rest of your project. The resolved provider is
> logged before the push. When there is no map file, or with `--no-map-update`, AWS SSM is used
> unless you pass `--provider`. CLI flags always override `$config`.
>
> **Map file update:** A single push also records the mapping in the map file: `--map` if given,
> otherwise `./envilder.json`. Every run logs what happened to the file (`Created envilder.json`,
> `Added API_KEY to envilder.json` or `API_KEY already mapped in envilder.json, no changes`).
> Use `--no-map-update` to push without reading or writing any map file. See
> [Map file update](#map-file-update) below.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./diagrams/push-single-dark.svg">
  <img src="./diagrams/push-single-light.svg" alt="Command line arguments and cloud credentials feed Envilder, which writes the secret to AWS SSM or Azure Key Vault.">
</picture>

**Example:**

```bash
envilder --push --key=API_KEY --secret-path=/myapp/api/key
```

Envilder asks for the value without showing what you type:

```text
Using configuration: provider=aws
Value for API_KEY (hidden):
```

Will push:

- The value you typed to secret path `/myapp/api/key`

When an `envilder.json` with an Azure `$config` is present in the current directory, the same command
targets Azure Key Vault automatically (logged as `Using configuration from envilder.json: provider=azure, ...`).
Pass `--provider`/`--vault-url` to override.

#### Where the value comes from

- **Without `--value`** (CLI 0.23 or later): Envilder asks for it on the terminal. The value is not shown, and it
  never reaches your shell history or the process list. This is the way to push a real secret.
- **With `--value=<value>`:** the value is a command-line argument. Your shell saves it in its history, and it is
  visible in the process list while the command runs. Use it for test values.
- **No interactive terminal, or the `CI` variable is set:** Envilder never waits for an answer. Without `--value`,
  the command fails with exit code 1.
- **Empty answer or Ctrl+C:** nothing is pushed and the map file is not touched. The exit code is 1 for an empty
  answer and 130 for Ctrl+C.
- **Values with several lines**, such as a PEM key: a paste with more than one line is refused and nothing is
  pushed. Add the mapping to `envilder.json`, put the value in a `.env` file and run `envilder --push`.

#### Git Bash on Windows

Git Bash turns a value that starts with `/` into a Windows path, so `--secret-path=/myapp/api/key` reaches Envilder
as `C:/Program Files/Git/myapp/api/key`. Envilder refuses it and pushes nothing. Run the command in PowerShell, or
turn the conversion off first:

```bash
export MSYS_NO_PATHCONV=1
```

#### Map file update

After a single push, `envilder.json` (or the file passed with `--map`) is ready for `envilder` and `envilder exec`:

```bash
envilder --push --key=API_KEY --secret-path=/myapp/api/key
envilder exec -- node app.mjs
```

- **New file:** created with the entry. For Azure it also gets `$config` with `provider` and `vaultUrl`.
  The AWS profile is never written. `$schema` is added only when the file name is not `envilder.json` or
  `envilder.*.json`: editors that use SchemaStore already validate those names.
- **Existing file:** the entry is appended at the end. Key order, indentation, line endings and the trailing
  newline are preserved, and `$config` is left untouched. `$schema` is not added to a file that lacks it.
- **Same variable, same path:** nothing is written.
- **Same variable, different path:** the command fails before pushing anything. Update the mapping by hand,
  or use `--no-map-update`.
- **Map file targets another provider or vault:** the secret is still pushed and a warning explains that the
  mapping was not added. The map file is not modified. Use `--map=<file>` to record it elsewhere.
- **Invalid JSON, or a `--map` whose directory does not exist:** the command fails before pushing.
- **Failed write or failed push:** the map file is restored to its previous content (or removed if this run
  created it). A failed write stops the command before anything is pushed.
- The secret value is never written to the map file.

> **Migration note:** Before this change, a single push never touched the file system. It now creates or
> updates `envilder.json` in the current directory by default. Pass `--no-map-update` to keep the previous
> behavior, for example in scripts that push from a directory where you do not want a map file.
> Local override files such as `envilder.local.json` are never written.

### Push Mode Options

| Option        | Description                                                |
|-------------- | ---------------------------------------------------------- |
| `--push`      | Required: Enables push mode                                |
| `--provider`  | Optional: Cloud provider `aws` (default) or `azure`        |
| `--vault-url` | Optional: Azure Key Vault URL (overrides `$config.vaultUrl`)|
| `--profile`   | Optional: AWS CLI profile to use (AWS only)                |
| `--envfile`   | Optional: Path to your local .env file (default: `.env`)   |
| `--map`       | Optional: Path to your parameter mapping JSON file (default: `envilder.json`) |

### Push Single Mode Options

| Option        | Description                                                |
|-------------- | ---------------------------------------------------------- |
| `--push`      | Optional: For single-variable push, `--key` + `--secret-path` already activate push mode; the examples include `--push` for clarity |
| `--provider`  | Optional: Cloud provider `aws` (default) or `azure`        |
| `--vault-url` | Optional: Azure Key Vault URL (overrides `$config.vaultUrl`)|
| `--profile`   | Optional: AWS CLI profile to use (AWS only)                |
| `--key`      | Required: Environment variable name                        |
| `--value`    | Optional: Value to store in your cloud provider. When it is left out, Envilder asks for it on the terminal without showing it. Required without an interactive terminal |
| `--secret-path` | Required: Full secret path in your cloud provider       |
| `--map`       | Optional: Map file that is created or updated with the mapping and read for `$config` (default: `envilder.json`) |
| `--no-map-update` | Optional: Push without reading, creating or updating any map file; provider and vault come only from flags |

### Push Mode Examples

**Push from .env file (multiple variables, zero-config):**

```bash
envilder --push
```

With explicit paths:

```bash
envilder --push --envfile=.env --map=envilder.json
```

With AWS profile:

```bash
envilder --push --envfile=.env.prod --map=envilder.json --profile=prod-account
```

**Azure Key Vault (via `$config` in map file):**

```bash
envilder --push --envfile=.env --map=envilder.azure.json
```

**Azure Key Vault (via CLI flags):**

```bash
envilder --push --provider=azure --vault-url=https://my-vault.vault.azure.net --envfile=.env --map=envilder.json
```

**Single variable push:**

```bash
envilder --push --key=API_KEY --secret-path=/my/path
```

With AWS profile:

```bash
envilder --push --key=API_KEY --secret-path=/my/path --profile=dev
```

Without recording the mapping:

```bash
envilder --push --key=API_KEY --secret-path=/my/path --no-map-update
```

With a test value on the command line:

```bash
envilder --push --key=API_KEY --value=fake-value --secret-path=/my/path
```
