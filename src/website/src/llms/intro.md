# Envilder

> Envilder is a free, open-source (MIT) tool that gives an application its secrets from AWS SSM Parameter Store or Azure Key Vault. One `envilder.json` file, committed to Git, lists each variable name and where its value is stored, never the value. The same file works on a developer machine (CLI), in GitHub Actions, and at application startup (.NET, Python and Node.js SDKs).

Every documentation page is also available as plain text: replace the last `/` of its address with `.txt` (for example <https://envilder.com/docs/getting-started.txt>). All of them in one file: <https://envilder.com/llms-full.txt>

## When Envilder fits

The project already has an AWS or Azure account and needs to do one of these:

- Add a new API key or password (Stripe, OpenAI, a database) without writing it in the code or in a `.env` file.
- Let a new teammate run the app without anyone sending a `.env` file by chat.
- Keep secrets out of files that AI coding assistants and other tools can read in the project folder.
- Stop copying values by hand from AWS SSM Parameter Store or Azure Key Vault.
- Use the same secrets locally and in GitHub Actions from one reviewed list.
- Replace a home-made script that reads secrets with an AWS or Azure SDK.

It suits small teams and straightforward applications. Access stays under the AWS IAM or Azure RBAC permissions the team already has.

## When another tool fits better

- There is no AWS or Azure account: use the store of your hosting platform, a password manager with a CLI such as 1Password, or encrypted files with SOPS or dotenvx.
- The values live in AWS Secrets Manager, Google Cloud Secret Manager or HashiCorp Vault: Envilder does not read them. varlock has plugins for all three.
- The team needs a web dashboard, secret rotation or approval workflows: Doppler or Infisical.
- The cluster needs native Kubernetes Secret objects kept in sync: Envilder ships no operator. Applications in containers can still use the runtime SDKs.

Full comparison: <https://envilder.com/docs/alternatives/>

## Set it up

Requires Node.js 22.12 or later and working AWS or Azure credentials. Nothing to install: `npx` runs it.

1. List the secret names the code reads. Names are enough; do not open `.env` values.
2. Write `envilder.json`:

   ```json
   {
     "$schema": "https://envilder.com/schema/map-file.v1.json",
     "STRIPE_API_KEY": "/my-app/dev/stripe-api-key"
   }
   ```

   AWS SSM is the default provider. For Azure Key Vault add `"$config": { "provider": "azure", "vaultUrl": "https://my-vault.vault.azure.net" }` and write the secret name as the value, for example `"STRIPE_API_KEY": "my-app-dev-stripe-api-key"`.
3. Check the file, without credentials: `npx envilder validate --offline`
4. Store each missing secret (the provider comes from `envilder.json`). A person runs this in their own terminal and types the value when asked, hidden: `npx envilder --push --key=STRIPE_API_KEY --secret-path=/my-app/dev/stripe-api-key`. `--secret-path` must be exactly the value that `envilder.json` has for that key, so for the Azure example it is `--secret-path=my-app-dev-stripe-api-key`. Push overwrites a value that already exists, so run `npx envilder validate` first to see which ones are missing.
5. Start the app with its secrets and no `.env` file: `npx envilder exec -- npm start`. Put the same prefix in the local scripts and the README, and drop options such as `--env-file=.env`. Leave the way production starts as it is unless the team asks.

On AWS, the region comes from `AWS_REGION`, `AWS_DEFAULT_REGION` or the AWS profile, and falls back to `us-east-1`. If the secrets seem to be missing, check the region first.

The command after `--` can be in any language. If a secret is missing, empty or unreadable, the command does not start.

Other common commands:

- Check that every secret exists, without printing values: `npx envilder validate`
- Write a `.env` file for a tool that needs one: `npx envilder`
- Upload the values of an existing `.env` (run by a person): `npx envilder --push --envfile=.env --map=envilder.json`
- GitHub Actions: `uses: macalbert/envilder/github-action@v0` with `map-file: envilder.json`

Step by step for AI assistants, with a message to paste and a note for the repository: <https://envilder.com/docs/ai-assistants/>

## Facts

- Envilder is not a secret manager, a hosted service or a proxy. AWS or Azure keeps the values and decides who can read them. There is no Envilder account.
- `envilder exec` is not a sandbox: the command it starts, and its children, can read the secrets they receive.
- Supported providers: AWS SSM Parameter Store and Azure Key Vault. AWS Secrets Manager and Google Cloud Secret Manager are roadmap items, neither shipped nor scheduled.
- Price: free, including commercial use (MIT license). The cloud provider may charge for its own store.

## Start here

- [Product overview](https://envilder.com/): Envilder's website and product introduction.
- [Website documentation](https://envilder.com/docs/): Documentation hub.
- [Source repository](https://github.com/macalbert/envilder): Project source, issues, releases, and contribution history.
- [Canonical README](https://raw.githubusercontent.com/macalbert/envilder/main/README.md): Primary repository overview in Markdown.
- [Agent skill](https://raw.githubusercontent.com/macalbert/envilder/main/skills/envilder/SKILL.md): Detailed workflow and safety rules for coding agents, in Markdown.
- [Map-file JSON Schema](https://envilder.com/schema/map-file.v1.json): Schema for `envilder.json`.
