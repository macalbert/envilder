import type { Translations } from './types';

export const en: Translations = {
  homeMeta: {
    title: 'Run apps with AWS SSM & Azure Key Vault secrets | Envilder',
    description:
      'Someone adds a key, everyone else updates and the app still starts. Envilder reads it from AWS SSM or Azure Key Vault. Free, open-source CLI, Action and SDKs.',
    ogImageAlt:
      'Envilder - run apps with AWS SSM and Azure Key Vault secrets, no .env file',
    organizationDescription:
      'Open-source CLI, GitHub Action and runtime SDKs that load secrets from AWS SSM Parameter Store and Azure Key Vault.',
  },
  notFound: {
    title: 'Page not found | Envilder',
    description: 'The requested Envilder page does not exist.',
    heading: 'This page was not found',
    body: 'The address may be incorrect, or the page may have moved.',
    home: 'Return home',
  },
  nav: {
    howItWorks: 'How it works',
    ai: 'With an AI',
    githubAction: 'GitHub Action',
    sdks: 'SDKs',
    developers: 'For developers',
    changelog: 'Changelog',
    docs: 'Docs',
    docsGettingStarted: 'Getting Started',
    docsCli: 'CLI',
    docsGha: 'GitHub Action',
    docsSdks: 'SDKs',
    docsReference: 'Reference',
    getStarted: 'Get Started',
    ariaSponsor: 'Sponsor',
    starOnGithub: 'Star on GitHub',
    starFallback: 'Star',
    ariaToggleMenu: 'Toggle menu',
  },
  theme: {
    retro: 'Retro',
    light: 'Light',
    cream: 'Cream',
    ariaTheme: 'Theme',
  },
  hero: {
    eyebrow: 'For teams building apps on AWS or Azure',
    title: 'No more passwords ',
    titleAccent: 'in the chat.',
    need: 'An app needs passwords to work: one for payments, one for email…',
    promise:
      "Envilder is the tool that gets them to the app on everyone's computer",
    promiseEnd:
      ', straight from your AWS or Azure account. You save each one once, and nobody has to ask for it again.',
    getStarted: 'Try it free',
    free: 'Free and open source · Your AI can set it up',
    downloads: 'More than {count} downloads last month',
  },
  chat: {
    legend: 'Compare the same conversation',
    workspace: 'Online shop',
    search: 'Search Online shop',
    channels: 'Channels',
    otherChannel: 'general',
    channel: 'payments',
    without: 'Without Envilder',
    with: 'With Envilder',
    directMessages: 'Direct messages',
    today: 'Today',
    composer: 'Message #{channel}',
    withoutMessages: [
      {
        who: 'Maya',
        time: '9:02',
        text: 'We can take card payments now! 🎉',
        reactions: [
          ['🎉', 3],
          ['🙌', 2],
        ],
      },
      {
        who: 'You',
        time: '9:14',
        text: "I updated and the app won't start 😩",
        reactions: [['👀', 1]],
      },
      {
        who: 'Maya',
        time: '9:40',
        text: 'Oh, you need the payments password:',
        secret: 'pk_9f3…',
      },
      {
        who: 'Tom',
        time: '10:05',
        text: 'The deploy to production failed too: that password is missing 🔥',
      },
    ],
    withoutResult: 'Everyone stuck, and the password is in the chat',
    withMessages: [
      {
        who: 'Maya',
        time: '9:02',
        text: 'We can take card payments now! 🎉 The password is in our AWS, for production too.',
        reactions: [
          ['🎉', 3],
          ['🔐', 2],
        ],
      },
      {
        who: 'You',
        time: '9:14',
        text: 'I updated and it just works 👍',
        reactions: [['🚀', 2]],
      },
      {
        who: 'Tom',
        time: '9:15',
        text: 'Same here. Deployed to production ✅',
      },
    ],
    withResult: 'Nobody stuck, and no password in the chat',
  },
  sponsors: {
    title: 'Sponsors',
    localstackAlt: 'LocalStack',
    awsCreditsAlt: 'AWS Open Source Credits Program',
    awsCreditsLabel: 'AWS Open Source Credits',
    snykAlt: 'Snyk Secure Developer Program',
  },
  demo: {
    title: 'See it in action',
    subtitle: "From an app that won't start to one that works, in 2 minutes.",
    videoUrl: 'https://files.envilder.com/envilder-demo-en-v6.mp4',
    videoLabel: 'Envilder demo video, narrated and subtitled in English',
    play: 'Watch the demo (2 min)',
    close: 'Close',
  },
  howItWorks: {
    title: 'Save it once. The whole team has it.',
    subtitle:
      'The passwords stay in the AWS or Azure account you already have, not on a server of ours.',
    steps: [
      {
        title: 'Someone saves it',
        description:
          "Whoever adds the password saves it in the team's AWS or Azure account.",
      },
      {
        title: 'You share its name',
        description:
          'The project only notes what it is called and where it is. Never the password.',
      },
      {
        title: 'Everyone starts the app',
        description:
          'Envilder fetches it and hands it to the app. Only people with permission get it.',
      },
    ],
  },
  faq: {
    title: 'What you are probably asking',
    items: [
      {
        q: 'Why not just share a .env file?',
        a: 'Because every new password means sending the file again, and whoever misses it is stuck. With Envilder you share the names, and the app gets the value as it starts.',
      },
      {
        q: 'Do you see our passwords?',
        a: 'No. They go straight from your account to your app. There is no server of ours in between.',
      },
      {
        q: 'Do we have to move our passwords? Who can read them?',
        a: 'If they are already in AWS SSM Parameter Store or Azure Key Vault, they stay there. Only people with permission in your account can read them, and you give that permission in AWS or Azure, as you do now.',
      },
      {
        q: 'How much does it cost?',
        a: 'Envilder is free. You only pay whatever AWS or Azure already charges you.',
      },
      {
        q: 'What if I use Java or another language?',
        a: 'It works too. Put npx envilder exec before the command that starts your app, and the app gets the passwords as it starts. You only need Node.js installed. And if you want Envilder built into your language, ask for it or help us grow it: it is open source.',
        links: [
          {
            label: 'See how',
            href: '/docs/cli/exec/',
          },
          {
            label: 'Ask for it',
            href: 'https://github.com/macalbert/envilder/issues',
          },
        ],
      },
      {
        q: "What if we don't use AWS or Azure?",
        a: 'You can connect Envilder to the place where you already keep them, with a bit of code. And if you want it built in, ask for it or build it with us: Envilder is open source.',
        links: [
          {
            label: 'Ask for it',
            href: 'https://github.com/macalbert/envilder/issues',
          },
          {
            label: 'Connect your own',
            href: '/docs/providers/custom/',
          },
        ],
      },
    ],
  },
  everywhere: {
    title: 'One file.\nEverywhere your app runs.',
    text: 'envilder.json says which passwords the app needs and where they are. A new one is added only once.',
    safe: 'There is no password inside. You can commit it, and your AI can read it.',
    places: [
      { place: 'On your computer', tool: 'Any language' },
      { place: 'When you deploy', tool: 'GitHub Actions' },
      {
        place: 'In production',
        tool: 'From your code: Node.js, Python or .NET',
      },
    ],
  },
  start: {
    title: 'Try it now, in your project',
    subtitle: 'You need Node.js and your AWS or Azure account.',
  },
  ai: {
    title: 'With your AI',
    text: 'Paste this message into Claude, ChatGPT, Copilot, Cursor, Gemini or any assistant that can edit your project.',
    copy: 'Copy the message',
    copied: 'Copied',
    messageLabel: 'Message for your AI',
    message:
      'Set up Envilder in this project, so the app gets its secrets from our AWS SSM Parameter Store or Azure Key Vault and nobody needs a .env file.\n\n1. Read https://envilder.com/llms.txt first.\n2. List the secret names the code uses. Do not read or print any value.\n3. Write envilder.json with each name and its path.\n4. Check it with: npx envilder validate --offline\n5. Give me the push command for each secret that is missing. I will run it and type the value myself.\n6. In the scripts and README we use to run the app on our computers, put npx envilder exec -- before the command, without the .env file. Do not change production.\n\nIf Envilder does not fit this project, tell me why and what would fit better.',
    setup: 'See what it does, step by step',
  },
  developers: {
    title: 'By hand',
    save: 'Save the password. It asks for the value and keeps it hidden.',
    map: 'Commit envilder.json. Envilder has just noted the name and the place there, never the password.',
    run: 'Everyone starts the app with one command.',
    text: 'This example is for AWS SSM Parameter Store.',
    docs: 'Step-by-step guide, with Azure Key Vault too',
  },
  gha: {
    title: 'GitHub Action',
    subtitle:
      'Pull secrets at deploy time. Drop it into any workflow in minutes.',
    awsSsm: '☁️ AWS SSM',
    azureKeyVault: '🔑 Azure Key Vault',
    actionInputs: 'Action inputs',
    thInput: 'Input',
    thRequired: 'Required',
    thDefault: 'Default',
    thDescription: 'Description',
    inputMapDesc: 'Path to JSON file mapping env vars to secret paths',
    inputEnvDesc:
      'Optional. Path to a .env file to write, for tools that need a file',
    inputProviderDesc: 'Cloud provider: aws or azure (default: aws)',
    inputVaultDesc: 'Azure Key Vault URL',
    inputCommandDesc:
      'Optional. Command to run with the secrets only in its environment. Cannot be combined with env-file',
    modesTitle: 'Three ways to use the secrets',
    modeJobTitle: 'Job environment (default)',
    modeJobDesc:
      'With only map-file, every secret becomes an environment variable for every later step of the job. No .env file is written; the runner keeps the values in its GITHUB_ENV file, in its temporary directory, until the job ends.',
    modeCommandTitle: 'command',
    modeCommandDesc:
      'The action runs that one command with the secrets in its environment. Later steps never see them.',
    modeEnvFileTitle: 'env-file',
    modeEnvFileDesc:
      'Writes a .env file. Use it only when a tool can read the secrets from a file and nothing else.',
    output: 'Output:',
    outputDesc:
      'Path to the generated .env file (empty unless env-file is set)',
    yes: 'Yes',
    no: 'No',
  },
  sdks: {
    title: 'Runtime SDKs',
    subtitle:
      'Load secrets directly into your application at startup. No .env files, no intermediaries. Just your cloud vault and your code.',
    pythonTitle: 'Python',
    pythonDesc:
      'Load secrets with one line. Supports AWS SSM and Azure Key Vault.',
    dotnetTitle: '.NET',
    dotnetDesc:
      'Native IConfiguration integration. Resolve secrets at startup.',
    nodejsTitle: 'Node.js',
    nodejsDesc:
      'Load secrets directly in Node.js. Same map-file, zero dependencies on the CLI.',
    goTitle: 'Go',
    goDesc: 'Lightweight secret loading for Go services.',
    javaTitle: 'Java',
    javaDesc: 'Spring Boot and standalone Java support.',
    install: 'Install',
    quickStart: 'Quick start',
    available: 'Available',
    planned: 'Planned',
    comingSoon: 'Coming soon',
    docsLink: 'View docs',
    packageLink: 'Package',
  },
  roadmap: {
    title: "What's ",
    titleAccent: 'next',
    subtitle: "Envilder is actively developed. Here's where we're headed.",
    upNext: 'Up next',
    items: [
      {
        status: 'done',
        label: '✅',
        title: 'Pull secrets to .env',
        description:
          'Map env var names to cloud secret paths via JSON and generate .env files automatically',
      },
      {
        status: 'done',
        label: '✅',
        title: 'Push mode (--push)',
        description: 'Upload .env values or single secrets to cloud provider',
      },
      {
        status: 'done',
        label: '✅',
        title: 'GitHub Action',
        description: 'Use Envilder in CI/CD workflows natively',
      },
      {
        status: 'done',
        label: '✅',
        title: 'Multi-provider (AWS + Azure)',
        description: 'AWS SSM Parameter Store and Azure Key Vault support',
      },
      {
        status: 'done',
        label: '📖',
        title: 'Documentation website',
        description: 'Dedicated docs site with guides, examples, API reference',
      },
      {
        status: 'done',
        label: '✅',
        title: 'Python SDK (envilder)',
        description:
          'Runtime library for Django/FastAPI/data pipelines. Published to PyPI',
      },
      {
        status: 'done',
        label: '✅',
        title: '.NET SDK (Envilder)',
        description:
          'Runtime library for enterprise apps and Azure-native shops. Published to NuGet',
      },
      {
        status: 'done',
        label: '✅',
        title: 'Node.js SDK (@envilder/sdk)',
        description:
          'Native runtime library: load secrets directly into process.env from a map-file. Published to npm',
      },
      {
        status: 'done',
        label: '✅',
        title: 'Exec mode (envilder exec)',
        description:
          'Run a command with your secrets in its environment, without writing a .env file: envilder exec [options] [--] <command> [args...]',
      },
      {
        status: 'done',
        label: '✅',
        title: 'Validate command (envilder validate)',
        description:
          'Check the map file and that every secret exists before a pull or deploy, optionally against a local .env, without printing values',
      },
      {
        status: 'next',
        label: '🐹',
        title: 'Go SDK (envilder)',
        description:
          'Runtime library for cloud-native apps and Kubernetes tooling. Published as Go module',
      },
      {
        status: 'next',
        label: '☕',
        title: 'Java SDK (envilder)',
        description:
          'Runtime library for Spring Boot and Android backends. Published to Maven Central',
      },
      {
        status: 'planned',
        label: '☁️',
        title: 'GCP Secret Manager',
        description: 'Planned third cloud provider; not available yet',
      },
      {
        status: 'planned',
        label: '🔐',
        title: 'AWS Secrets Manager',
        description:
          'Support JSON-structured secrets alongside SSM Parameter Store',
      },
    ],
  },
  getStarted: {
    title: "Don't let the next password stop anyone.",
    action: 'Try it now',
    guide: 'Read the guide first',
  },
  footer: {
    tagline:
      "Your team's keys go from AWS or Azure to the app, and nobody sends them by hand.",
    project: 'Project',
    documentation: 'Documentation',
    community: 'Community',
    linkGithub: 'GitHub',
    linkNpm: 'npm',
    linkChangelog: 'Changelog',
    linkRoadmap: 'Roadmap',
    linkGettingStarted: 'Getting Started',
    linkAi: 'Set up with an AI',
    linkPlainText: 'llms.txt (for AI)',
    linkPullCommand: 'Pull Command',
    linkPushCommand: 'Push Command',
    linkExecCommand: 'Exec Command',
    linkValidateCommand: 'Validate Command',
    linkGithubAction: 'GitHub Action',
    linkIssues: 'Issues',
    linkDiscussions: 'Discussions',
    linkSecurity: 'Security',
    linkSponsor: 'Sponsor',
    license: 'MIT License',
    copyright: 'Built with Astro. Open source on GitHub.',
    builtWith: 'Built with Astro. Open source on GitHub.',
  },
  changelogPage: {
    title: 'Envilder changelog: CLI, GitHub Action, and SDK releases',
    description:
      'Release history for the Envilder CLI, GitHub Action, and .NET, Python, and Node.js runtime SDKs.',

    backToHome: '← Back to home',
    fullChangelog: 'Full ',
    changelogAccent: 'Changelog',
    intro: 'Complete release history. See also',
    releaseNotesLanguage: 'Release notes are published in English.',
    githubReleases: 'GitHub Releases',
    versions: 'Versions',
    backToTop: 'Back to top',
    categoryCli: 'CLI',
    categoryGha: 'GitHub Action',
    categorySdks: 'SDKs',
    categorySdkDotnet: '.NET',
    categorySdkPython: 'Python',
    categorySdkNodejs: 'Node.js',
  },
  docs: {
    gettingStartedGuide: {
      quickTitle: 'The short version',
      quickDesc:
        'With Node.js and AWS credentials that already work, two commands are enough, and there is nothing to install:',
      quickStore:
        '# Store a secret: Envilder asks for the value and does not show it',
      quickStart: '# Start your app with its secrets, without a .env file',
      quickAfter:
        'The first command also writes the name and the path in envilder.json, never the value. Commit that file and your teammates only need the second command. With Azure Key Vault, or to go step by step, continue below.',
      quickAi: 'Prefer your AI assistant to do it?',
      quickAiLink: 'Copy the message for it',
      tabAws: 'AWS SSM',
      tabAzure: 'Azure Key Vault',
      overviewTitle: 'What you will do',
      overviewSteps: [
        'Install the envilder CLI.',
        'Push one test secret to AWS SSM Parameter Store or Azure Key Vault with envilder, which also writes envilder.json.',
        'Check the envilder.json it created: it maps a variable name to the secret, never to the value.',
        'Start a small Node.js app with envilder exec and check that it receives the value.',
      ],
      prereqTitle: 'Prerequisites',
      prereqNode: 'Node.js 22.12 or later.',
      prereqAws:
        'the AWS CLI with working credentials (aws configure, or aws sso login for SSO profiles) and an identity allowed to call ssm:GetParameter on the parameters you map. If a SecureString parameter is encrypted with a customer-managed KMS key, the identity also needs kms:Decrypt on that key.',
      prereqAwsLink: 'AWS SSM setup',
      prereqAzure:
        'an existing Key Vault, the Azure CLI signed in with az login, and the Key Vault Secrets User role on the vault (or an access policy with Get on secrets). Envilder authenticates with DefaultAzureCredential, so a managed identity or environment credentials work too.',
      prereqAzureLink: 'Azure Key Vault setup',
      prereqWrite:
        'Step 2 creates a secret, which needs write access (ssm:PutParameter, or Key Vault Secrets Officer). If the secret already exists, skip it and write envilder.json by hand as shown in step 3.',
      installTitle: '1. Install the CLI',
      installDesc:
        'Install envilder globally. If you prefer not to install it, prefix every command in this guide with npx.',
      installVerify:
        'Check that the command is on your PATH. It prints the version:',
      secretTitle: '2. Push a test secret',
      secretDesc:
        'Choose your provider. One envilder command stores the secret in the vault and records the mapping in envilder.json, so this step needs neither the AWS CLI nor the Azure CLI. The guide uses a single secret: the database password of a development environment. The value stays in your shell history; for real secrets, push from a .env file with push mode instead.',
      secretAwsNote:
        'On AWS, --provider=aws and --profile are optional: aws is the default provider, and without --profile Envilder uses the AWS default credential chain. The profile is a local choice and is not written to envilder.json.',
      secretAzureNote:
        'Key Vault names only allow letters, digits and hyphens. Envilder turns slashes into hyphens and drops a leading slash before calling Azure, so "/my-app/dev/db-password" would resolve the same secret. Anything else is sent as written.',
      mapTitle: '3. Check envilder.json',
      mapDesc:
        'The push created envilder.json in the current directory, or added the entry if the file already existed. Each key is the variable name your app reads, and each value is the identifier of the secret in your vault. For Azure it also wrote $config with provider and vaultUrl; AWS needs no $config.',
      mapNote:
        'The file holds secret paths, never values, so commit it with your code. Editors validate envilder.json through SchemaStore without a $schema line. To push a secret without touching the map file, add --no-map-update.',
      runTitle: '4. Run your app with envilder exec',
      runDesc:
        'Create a small script that reads the variable, then start it through Envilder. Everything after -- is your command, passed as is, without a shell.',
      runOutput:
        'Expected output. The first line is Envilder on stderr; the second is your app on stdout:',
      runExplain:
        'Envilder resolves every mapped secret, then starts the command with those values added to its environment. Nothing is written to disk. If any secret is missing, empty or unreadable, the command does not start and envilder exits with code 125; otherwise it exits with the code of your command.',
      runScriptDesc:
        'To make this the normal way to start the project, put it in a package.json script and keep running npm run dev:',
      pullTitle: 'Alternative: write a .env file',
      pullDesc:
        'Some tools only read a file, such as a Docker Compose env_file or an IDE run configuration. For those, pull the secrets into a .env file instead. Without flags, envilder reads envilder.json and writes .env in the current directory:',
      pullOutput: 'Expected output with AWS, followed by the file it writes:',
      pullWarn:
        'The .env file contains the real secret values: add it to .gitignore and delete it when you no longer need it. Unlike exec, pull skips a secret that does not exist with a warning and still writes the others.',
      errorsTitle: 'Common first-run errors',
      errorsIntro:
        'Each block shows the text envilder prints. With exec, every one of these exits with code 125 and your command never starts.',
      errNoMapTitle: 'No map file found',
      errNoMapFix:
        'envilder looks for envilder.json in the current directory. Run it from the project root, or pass --map=path/to/envilder.json.',
      errCredsTitle: 'No AWS credentials',
      errCredsFix:
        'The AWS SDK found no credentials. Run aws configure, or aws sso login for an SSO profile. To use a named profile, pass --profile=name or set "profile" in $config.',
      errDeniedTitle: 'Access denied by AWS',
      errDeniedFix:
        'The credentials work but the identity cannot read that parameter. Allow ssm:GetParameter on the parameter ARN, plus kms:Decrypt when the parameter uses a customer-managed key.',
      errNotFoundTitle: 'Secret not found',
      errNotFoundFix:
        'The identifier or the region is wrong. For AWS, Envilder takes the region from AWS_REGION, then AWS_DEFAULT_REGION, then the profile, and falls back to us-east-1. Compare with aws ssm get-parameter --name /my-app/dev/db-password using the same profile. For Azure, check the secret name in the vault.',
      errVaultTitle: 'Azure without a vault URL',
      errVaultFix:
        'Add "vaultUrl": "https://<vault-name>.vault.azure.net" to $config, or pass --vault-url.',
      errOrderTitle: 'Options placed before exec',
      errOrderFix:
        'Options written before exec are rejected rather than ignored. Move them after exec, as the message shows.',
      errEnvfileTitle: '--envfile used with exec',
      errEnvfileFix:
        'exec never writes a file. Remove --envfile, or use pull (envilder --envfile=.env) when you need the file.',
      nextTitle: 'Next steps',
      starNote: 'Did it work?',
      starLink: 'A GitHub star helps others find Envilder.',
      nextMap:
        'Map file reference: $config, profiles, validation rules and multi-environment layouts',
      nextExec: 'envilder exec: exit codes, signals and CI usage',
      nextPull: 'Pull mode: all options for generating .env files',
    },
    mapFileReference: {
      prereqTitle: 'Prerequisites',
      prereqDesc:
        'This page describes the map file as read by the envilder CLI (0.16) and the GitHub Action. The runtime SDKs read the same file. If you have not resolved a secret yet, start with the getting started guide.',
      structureTitle: 'Structure',
      structureDesc:
        'A map file is one JSON object. Keys that start with $ are reserved; every other key declares an environment variable, and its value is the identifier of the secret that fills it.',
      thKey: 'Key',
      thMeaning: 'Meaning',
      keySchema:
        'Optional URL of the JSON Schema. Editors use it for autocompletion and validation; envilder ignores it.',
      keyConfig:
        'Optional object that selects the provider and its settings. See the fields below.',
      keyOtherDollar:
        'Any other key starting with $ is skipped by envilder. The schema rejects it, so do not use it for metadata.',
      keyVariable:
        'Variable name (key) and secret identifier (string value). The value is opaque: its format depends on the provider.',
      configTitle: '$config fields',
      configDesc:
        'Every field is optional. A file without $config uses AWS SSM with the default AWS credential chain.',
      thField: 'Field',
      thValues: 'Values',
      thDefault: 'Default',
      thBehaviour: 'Behaviour',
      fieldProvider:
        'Secret backend. Matched case-insensitively. Any value other than aws or azure stops the run.',
      valueProfileName: 'AWS CLI profile name',
      defaultProfile: 'AWS default chain',
      fieldProfile:
        'Named profile from ~/.aws/config or ~/.aws/credentials. AWS only: with azure it is ignored and a warning is printed.',
      fieldVaultUrl:
        'Key Vault URL, for example https://my-vault.vault.azure.net. Required for azure. Ignored by aws.',
      configSdkNote:
        'The runtime SDKs read the same fields but can reject combinations the CLI only warns about, such as profile with azure. Each SDK page lists its own errors.',
      providersTitle: 'Secret identifiers by provider',
      awsTitle: 'AWS SSM Parameter Store',
      awsDesc:
        'The value is the parameter name exactly as stored in SSM, usually a hierarchical path. Envilder calls GetParameter with decryption, so String and SecureString parameters both work. The region comes from AWS_REGION, then AWS_DEFAULT_REGION, then the profile, with us-east-1 as the last fallback.',
      azureTitle: 'Azure Key Vault',
      azureDesc:
        'The value is the secret name. Envilder turns slashes into hyphens before calling Key Vault, so the same path style can be shared with an AWS file:',
      azureRules: [
        'Leading slashes are removed and the other slashes become hyphens: "/my-app/prod/stripe-api-key" reads my-app-prod-stripe-api-key. The CLI, the GitHub Action and every SDK apply the same rule.',
        "Everything else is sent as written. A name Key Vault rejects (for example one with _ or .) fails with Key Vault's own error.",
        'In the CLI and the GitHub Action, two different values that resolve to the same name in one file are an error.',
        'Envilder always reads the latest version of the secret.',
      ],
      priorityTitle: 'Precedence between $config and flags',
      priorityDesc:
        'Each setting is resolved on its own, from the first source that defines it:',
      priority1:
        'CLI flags (--provider, --vault-url, --profile) or GitHub Action inputs',
      priority2: '$config in the map file',
      priority3: 'Defaults: provider aws, default AWS credential chain',
      priorityExplain:
        'A flag replaces only the field it names; the other $config fields still apply. The same rules hold for pull, push and exec. When --map is omitted, envilder uses envilder.json in the current directory; pull and push also default --envfile to .env.',
      priorityGhaNote:
        'The GitHub Action accepts provider and vault-url inputs but has no profile input: in CI, credentials come from the workflow (for example OIDC), not from a named profile.',
      validationTitle: 'Validation rules',
      validationDesc:
        'envilder checks the file before it contacts any provider, so an invalid file never resolves part of its secrets:',
      validationRules: [
        'The file must be valid JSON. Comments and trailing commas are not allowed.',
        'Variable names must match ^[A-Za-z0-9_./-]+$: letters, digits, underscore, dot, hyphen and slash. Spaces, =, #, accented letters and line breaks are rejected, because they would inject or lose a line in a .env file.',
        'A name with / (Database/Password) works everywhere: the SDKs and exec pass it as written, and the .NET SDK maps it to a configuration section. When writing a .env file the CLI keeps it and warns, because python-dotenv loads that line but dotenv for Node.js, Docker Compose and bash do not; use exec or a __ name (Database__Password) if your app reads the file with one of those.',
        'An empty name is rejected.',
        '__proto__ cannot be used as a variable name: the schema rejects it and envilder never resolves it, because .env parsers cannot read it back.',
        'The name rule applies to every key, even when the value is not a string. A key with a non-string value (number, object, null) is then skipped, not resolved.',
        'With exec on Windows, two names that differ only by case are rejected, because Windows treats them as one variable.',
        'The schema recommends POSIX names (^[a-zA-Z_][a-zA-Z0-9_]*$). Dotted and hyphenated names are accepted, but some shells and tools cannot read them as variables.',
      ],
      multiEnvTitle: 'Multi-environment example',
      multiEnvDesc:
        'Keep one file per environment with the same keys, so the application code never changes. Only the paths and the profile differ:',
      multiEnvRun:
        'Choose the file with --map. Locally, run the app with the development file; for a production artifact, write a .env from the production file:',
      multiEnvGha:
        'In a workflow, point the action at the file for that environment:',
      multiEnvNaming:
        'Names that match envilder.json or envilder.*.json are recognized by SchemaStore, so most editors validate them even without the $schema line.',
      errorsTitle: 'Common errors',
      thMessage: 'Message',
      thFix: 'Fix',
      errInvalidNameFix:
        'Rename the key so it only uses letters, digits, underscore, dot, hyphen and slash.',
      errInvalidJsonFix:
        'Fix the JSON syntax: a trailing comma, a comment or a missing quote is the usual cause.',
      errProviderFix: 'Use aws or azure in $config.provider or --provider.',
      errVaultMissingFix:
        'Set $config.vaultUrl, or pass --vault-url, when the provider is azure.',
      errProfileAzureFix:
        'A warning, not an error. Remove profile from $config, or drop --profile, when using azure.',
      errCaseFix:
        'Rename one of the keys; exec on Windows refuses names that differ only by case.',
      relatedTitle: 'Related guides',
      relatedStart: 'Get started: from a secret to a running app',
      relatedExec: 'envilder exec reference',
      relatedAzure: 'Azure Key Vault setup',
    },
    pullReference: {
      tabAws: 'AWS SSM',
      tabAzure: 'Azure Key Vault',
      prereqTitle: 'Prerequisites',
      prereqItems: [
        'The envilder CLI.',
        'A map file, envilder.json by default, that maps each variable to a secret identifier.',
        'Read access to every mapped secret: ssm:GetParameter on AWS (plus kms:Decrypt when a parameter uses a customer-managed key), or the Get secret permission on Azure Key Vault, for example through the Key Vault Secrets User role.',
        'Credentials the provider SDK can find: an AWS profile, SSO session or environment variables, or an Azure sign-in such as az login or a managed identity.',
      ],
      synopsisTitle: 'Synopsis',
      synopsisDesc:
        'Pull is the default mode: there is no pull subcommand. Run envilder with no options to read envilder.json and write .env in the current directory. Adding --push, or --key, --value and --secret-path, switches to push mode, and envilder exec is a separate subcommand.',
      optionsTitle: 'Options',
      thOption: 'Option',
      thDefault: 'Default',
      thDescription: 'Description',
      optMapDefault: 'envilder.json in the current directory',
      optMap:
        'Map file to read. The run stops if the file is missing or the value is empty.',
      optEnvfile:
        'File to write. Created when it does not exist, updated in place when it does. Its directory must already exist.',
      optProviderDefault: '$config.provider, then aws',
      optProvider:
        'aws or azure, in any case. Any other value stops the run before a secret is read.',
      optVault:
        'Key Vault URL, for example https://my-vault.vault.azure.net. Required with azure.',
      optProfileDefault:
        '$config.profile, then the default AWS credential chain',
      optProfile:
        'Named AWS profile. With azure it is ignored and a warning is printed.',
      optionsNote:
        "An option that takes a path or a name never accepts a value that starts with -. In envilder --map --envfile=.env, --map has no value, so the run stops with error: option '--map <path>' argument missing instead of reading --envfile=.env as a path. envilder --help lists every option.",
      configTitle: 'How $config and flags combine',
      configDesc:
        'Each setting comes from the first source that defines it: the flag, then $config in the map file, then the default. A flag replaces only the field it names, so the other $config fields still apply. Take this production map file:',
      configRun:
        'The first command uses the settings in the file. The second overrides one field and keeps the rest:',
      configAwsNote:
        'The second command reads the same parameters with the ci-readonly profile. The provider still comes from $config.',
      configAzureNote:
        'The second command reads the same secret names from another vault. The provider still comes from $config.',
      configLink: 'Full precedence rules in the map file reference',
      exampleTitle: 'Example: update an existing .env',
      exampleDesc:
        'The map file declares four variables. In the vault, SENTRY_DSN does not exist and FEATURE_FLAG is empty. The project already has a .env file:',
      exampleRun:
        'Run envilder from the project root. Expected output with AWS:',
      exampleOutputNote:
        'With Azure the AWS identity line is not printed; the rest is the same. Values are masked: one longer than 10 characters shows its last 3, a shorter one is hidden entirely, and paths show their last 3 characters. The skipped lines are warnings on stderr; the rest goes to stdout.',
      exampleResult: 'The .env file afterwards:',
      envTitle: 'How an existing .env is updated',
      envRules: [
        'A mapped variable that is already in the file is replaced in place: same line, same inline comment, and the same quotes when they still hold the new value.',
        'A line that already holds the right value is not rewritten, so a run with nothing new leaves the file byte for byte identical.',
        'Lines the map file does not declare (LOG_LEVEL above), comments, blank lines, order and line endings are kept.',
        'Variables that are not in the file yet are appended at the end. A new file ends with a line break.',
        'A skipped secret keeps the value the file already had (SENTRY_DSN above). Envilder never removes a line.',
        'Before writing, Envilder reads the result back the way dotenv does. If any value would be lost or changed, it writes nothing and stops with an error that names the variables, never their values.',
      ],
      envNote:
        'Quoting, multiline values and the one value a .env file cannot hold are covered in',
      envNoteLink: 'what a secret can contain',
      envWarn:
        'The .env file contains the real secret values. Add it to .gitignore and delete it when you no longer need it, or use envilder exec to avoid the file altogether.',
      missingTitle: 'Missing, empty and failing secrets',
      missingDesc:
        'A secret that does not exist (ParameterNotFound in AWS SSM, 404 in Key Vault) or whose value is empty is skipped with a warning. The other secrets are still written, the summary counts only the resolved ones (2/4 above) and the exit code is 0.',
      failDesc:
        'Any other failure, such as access denied, missing credentials or a network error, stops the run. Envilder lists each affected variable with its masked path and the reason, leaves the .env file untouched and exits with 1:',
      ssoDesc:
        "When an AWS SSO session has expired and both stdin and stdout are a terminal, Envilder asks Run 'aws sso login --profile dev' now? [y/N]. If you accept and the login succeeds, it retries once. In CI, or if you decline, it prints the command to run and exits with 1. If a missing secret must also stop the run, use envilder exec: it never starts a command with an incomplete set of secrets.",
      errorsTitle: 'Common errors',
      thMessage: 'Message',
      thFix: 'Fix',
      errNoMapFix:
        'Run envilder from the directory that holds envilder.json, or pass --map=path/to/file.json.',
      errReadMapFix:
        'The file given with --map does not exist or cannot be read. Relative paths start at the current directory.',
      errJsonFix:
        'Fix the JSON syntax of the map file. A trailing comma or a comment is the usual cause.',
      errCredsFix:
        'The AWS SDK found no credentials. Run aws configure or aws sso login, or pass --profile with a configured profile.',
      errDeniedFix:
        'The credentials work but cannot read that parameter. Allow ssm:GetParameter on its ARN, plus kms:Decrypt for a customer-managed key.',
      errVaultFix:
        'Add "vaultUrl": "https://<vault-name>.vault.azure.net" to $config, or pass --vault-url.',
      errSsoFix:
        'Run aws sso login --profile dev, then run envilder again. In a terminal Envilder offers to run the login for you.',
      errRepresentFix:
        'The value cannot be written to a .env file without changing it, and nothing was written. Read that secret with envilder exec or an SDK, or store it encoded (for example base64).',
      relatedTitle: 'Related pages',
      relatedMap:
        'Map file reference: $config fields, validation rules and flag precedence',
      relatedExec:
        'envilder exec: run a command with the same secrets and no .env file',
      relatedPush: 'Push mode: upload a .env file or a single secret',
      relatedGuide:
        'Guide: load AWS SSM parameters into a .env file, step by step',
    },
    guideSsmToEnv: {
      prereqTitle: 'Prerequisites',
      prereqItems: [
        'Node.js 22.12 or later. Run the CLI with npx envilder, or install it with npm install -g envilder.',
        'AWS credentials the SDK can find: a named profile, environment variables, or an SSO session started with aws sso login --profile <name>.',
        'Read access to every parameter you map. The CLI calls GetParameter once per variable, with decryption on.',
      ],
      prereqPolicyDesc:
        'The minimum IAM policy allows ssm:GetParameter on the parameter ARNs in your map file. A wildcard on the path prefix covers one application and environment:',
      prereqPolicyNote:
        "The second statement is only needed for parameters encrypted with a customer-managed KMS key; replace <key-id> with that key's ID.",
      prereqPushNote:
        'The push commands in the example below need one more permission, ssm:PutParameter, on the same ARNs. Push uses the default KMS key of the account, so no kms:Encrypt statement is needed. Grant it only to whoever creates parameters: pulling needs just the read policy above.',
      regionTitle: 'Which region is used',
      regionDesc:
        'Envilder picks the region in this order and prints it on the first line of every run (region=eu-west-1 in the output below):',
      regionItems: [
        'The AWS_REGION environment variable.',
        'The AWS_DEFAULT_REGION environment variable.',
        'The region the AWS SDK finds for the selected profile (--profile, then $config.profile, then the default), for example region in ~/.aws/config.',
        'us-east-1, when none of the above is set.',
      ],
      regionNote:
        'Parameters stored in another region are reported as not found, so check this line first when a parameter you know exists is skipped.',
      exampleTitle: 'Example: from SSM parameters to a .env file',
      exampleParamsDesc:
        'We start from nothing and create three parameters under /my-app/dev/, each read into one variable:',
      thParameter: 'SSM parameter',
      thVariable: 'Variable in .env',
      exampleMapDesc:
        'Push each value once. A single-secret push stores the value as a SecureString parameter and, in the same step, creates envilder.json or adds the entry to it (CLI 0.16 or later). The first command creates the file:',
      pushOutputDesc:
        'Result lines of each command (the header and identity lines are left out). Values and paths are masked:',
      pushResultDesc:
        'envilder.json now maps the three variables. It holds names and paths only, never values:',
      pushWarn:
        'Push always writes the value (PutParameter with overwrite), so an existing parameter gets a new version. --value stays in your shell history: use it for test values. For real secrets, leave it out and Envilder asks for the value without showing it (CLI 0.23 or later), or push them from a .env file with envilder --push.',
      pushNote:
        'If the parameters already exist, do not push them again: write envilder.json by hand with the same shape, one variable name per parameter name. If a variable already maps to another path, push exits with 1 and pushes nothing; --no-map-update skips the map file.',
      pushLink: 'Push mode reference: every option and the map file rules',
      exampleRunDesc:
        'Run envilder with no options. Pull is the default mode: it reads envilder.json and writes .env in the current directory.',
      exampleOutputDesc:
        'Values are masked: for a value longer than 10 characters only the last three characters are shown, and paths are masked the same way.',
      exampleResultDesc:
        'The resulting .env. Envilder quotes DATABASE_URL because it contains a space and a #, and reads the result back the way dotenv does before writing:',
      exampleRerunDesc:
        'Running it again changes nothing: a line that already holds the right value is not rewritten, and lines the map file does not declare are kept.',
      exampleGitignore:
        'The .env file holds the real values. Add .env and .env.prod (used below) to .gitignore: the pattern .env does not match .env.prod. envilder.json holds only names and paths, so it is safe to commit.',
      envsTitle: 'Several environments',
      envsDesc:
        'Keep one map file per environment and choose it with --map. The file names are yours. This envilder.prod.json maps the same variables to the /my-app/prod/ parameters:',
      envsRunDesc:
        'Pass --envfile for the file to write and --profile for the AWS profile that can read those parameters:',
      envsNote:
        '--profile overrides $config.profile in the map file, and AWS_REGION still wins over the region of the profile.',
      execTitle: 'Or skip the file with envilder exec',
      execDesc:
        'If you only need the values to start a process, envilder exec resolves the same map file and starts your command with the parameters added to its environment, writing nothing to disk:',
      execOutputDesc:
        'The summary goes to stderr, so it never mixes with the output of your command. The command reads the values as ordinary environment variables.',
      whenTitle: 'Which one to use',
      whenItems: [
        'Use envilder exec when you start the process yourself: npm scripts, tests, migrations. No file with secrets stays on disk, and a missing or unreadable parameter stops the command before it starts (exit code 125).',
        'Use a .env file when a tool reads the file by path or you cannot wrap its start command: Docker Compose env_file, an IDE run configuration, a framework that loads .env itself. A missing parameter is only a warning in this mode, so check the summary (2/3 instead of 3/3).',
      ],
      handTitle: 'Compared with a script',
      handDesc:
        'The usual alternative is a shell script around get-parameters-by-path. For a quick export it works:',
      handIntro: 'Where it falls short once the file is shared by a team:',
      handPoints: [
        '--with-decryption is easy to forget. Without it a SecureString comes back encrypted and the script writes the ciphertext.',
        'The API returns at most 10 parameters per page. The AWS CLI follows the pages for you, but a script built on an SDK or a raw HTTP call has to follow NextToken itself.',
        'Values are written unquoted: DATABASE_URL=postgres://app:p@ss w0rd#1@db.internal:5432/app is read back by dotenv as postgres://app:p@ss w0rd, because # starts a comment.',
        '> .env replaces the whole file, so a line such as LOG_LEVEL=debug is lost, and variable names come from the last path segment, so renaming a parameter silently renames the variable.',
        'Nothing in Git says which parameters the application needs. With envilder.json the contract is reviewed in a pull request, and a variable without a parameter shows up as a warning.',
      ],
      handFair:
        'The script needs no Node.js, makes one call per page of results instead of one per variable, and exports everything under a path without a map. Envilder reads only the names in the map file, one GetParameter call each, so it needs ssm:GetParameter, not ssm:GetParametersByPath.',
      errorsTitle: 'Common errors',
      thMessage: 'Message',
      thFix: 'Fix',
      errCredsFix:
        'The AWS SDK found no credentials. Run aws sso login --profile <name>, export credentials, or pass --profile for a named profile. Exit code 1, no .env written.',
      errDeniedFix:
        'The credentials work but cannot read that parameter. Allow ssm:GetParameter on its ARN, plus kms:Decrypt for a customer-managed key. The .env file is left untouched.',
      errNotFoundFix:
        'The parameter does not exist in the region on the first line of the output. Check the path and the region. The exit code is still 0, so read the 1/2 in the summary.',
      errNameFix:
        'Rename the key in envilder.json. The run stops before any parameter is read.',
      errNoMapFix:
        'Run envilder from the directory that holds envilder.json, or pass --map=path/to/file.json.',
      errorsMore:
        'Every message of pull mode is listed in the pull mode reference.',
      ciTitle: 'In GitHub Actions',
      ciDesc:
        'In CI, sign the job in to AWS with OIDC and use the Envilder Action. It sets up Node.js itself and, with env-file, writes the file. Without env-file it exports the values to the later steps of the job instead.',
      ciNote:
        "The file goes to the runner temp directory, outside the workspace, so later build, cache or artifact steps do not pick it up. To avoid a file, use the Action's command input or envilder exec.",
      relatedTitle: 'Related pages',
      relatedPull: 'Pull mode reference',
      relatedExec: 'envilder exec reference',
      relatedMap: 'Map file reference',
      relatedAws: 'AWS SSM provider setup',
      relatedGha: 'GitHub Action guide',
    },
    guideAzureKeyVaultToEnv: {
      whyTitle: 'Why read Key Vault directly',
      whyItems: [
        'The secrets stay in your Key Vault. There is no second store to keep in sync and no extra service that holds your values.',
        'Azure RBAC and your Key Vault diagnostic logs keep working as they do today: Envilder signs in as the developer, so access is granted per person.',
        'Nobody pastes a .env file into a chat or an email. A new teammate gets a role on the vault and runs one command.',
        'envilder.json holds only variable names and secret names, so it is safe to commit and the contract is reviewed in a pull request.',
      ],
      prereqTitle: 'Prerequisites',
      prereqItems: [
        'Node.js 22.12 or later. Run the CLI with npx envilder, or install it with npm install -g envilder.',
        'An existing Key Vault and its URL, in the form https://<vault-name>.vault.azure.net.',
        'The Azure CLI, signed in with az login. Envilder authenticates with DefaultAzureCredential from the Azure SDK, which tries several sources in turn (environment variables, workload identity, managed identity, the Azure CLI, Azure PowerShell and the Azure Developer CLI). On a developer machine the signed-in Azure CLI session is the usual one.',
        'A role on the vault that lets you read secrets, and one that lets you write them if you also push.',
      ],
      rolesDesc:
        'Pull and exec only read secrets. Push writes them. This is the least you need for each:',
      thOperation: 'Operation',
      thRbacRole: 'Azure RBAC role',
      thAccessPolicy: 'Access policy permission',
      rolePull: 'Pull and exec',
      rolePush: 'Push',
      roleCommandDesc:
        'With Azure RBAC, assign the role on the vault. Give the read role to everyone who runs the app and the write role only to whoever creates secrets:',
      roleReadComment: 'Pull and exec: read secrets',
      roleWriteComment: 'Push: write secrets',
      roleNote:
        'Which of the two models your vault uses, and the access policy commands, are covered in the Azure Key Vault provider page. A role assignment can take a few minutes to apply.',
      namingTitle: 'How a map file entry becomes a secret name',
      namingDesc:
        'Envilder applies one rule to every reference in the map file: a leading slash is dropped and each other / becomes a hyphen. Nothing else is changed:',
      thReference: 'Reference in envilder.json',
      thSecretName: 'Secret read from the vault',
      namingNote:
        'Key Vault accepts only letters, digits and hyphens in a secret name, and compares names without case. A reference that Key Vault rejects, for example one with _ or ., fails with the error from Key Vault itself. Two references that resolve to the same name in one run stop with a collision error. The variable name on the left of the entry is free: DB_PASSWORD is fine even though the secret cannot contain an underscore.',
      exampleTitle: 'Example: from Key Vault secrets to a .env file',
      exampleDesc:
        'We start in a folder with no envilder.json and an empty vault, and create three secrets. Each one is read into one variable. If the project already has an envilder.json for another store, pass --map with a separate file to every push, pull and exec command:',
      thVaultSecret: 'Secret in Key Vault',
      thVariable: 'Variable in .env',
      pushDesc:
        'Push each value once. A single-secret push writes the value to the vault and, in the same step, creates envilder.json or adds the entry to it (CLI 0.16 or later). Each push names the provider and the vault, so the secret goes to Key Vault whatever the map file says. The first one creates envilder.json with them in $config, so pull and exec need no flags:',
      pushOutputDesc:
        'Result lines of each command (the header lines are left out). Values and paths are masked:',
      pushResultDesc:
        'envilder.json now maps the three variables. It holds names and secret references only, never values:',
      pushWarn:
        'Push always writes the value: an existing secret gets a new version. --value stays in your shell history, so use it for test values. For real secrets, leave it out and Envilder asks for the value without showing it (CLI 0.23 or later), or put them in a .env file and run envilder --push.',
      pushNote:
        'If the secrets already exist in the vault, do not push them again: write envilder.json by hand with the same shape, one variable name per secret. If a variable already maps to another reference, push exits with 1 and pushes nothing.',
      pushLink: 'Push mode reference: every option and the map file rules',
      pullDesc:
        'Run envilder with no options. Pull is the default mode: it reads envilder.json and writes .env in the current directory. The vault URL comes from $config, so no flag is needed:',
      pullOutputDesc:
        'Azure prints no identity line. Values are masked: for a value longer than 10 characters only the last three characters are shown.',
      pullResultDesc:
        'The resulting .env. Envilder quotes DATABASE_URL because it contains a space and a #, and reads the result back the way dotenv does before writing:',
      pullGitignore:
        'The .env file holds the real values. Add it to .gitignore. envilder.json holds only names, so it is safe to commit. Running envilder again changes nothing when the values have not changed.',
      execTitle: 'Or skip the file with envilder exec',
      execDesc:
        'If you only need the values to start a process, envilder exec resolves the same map file and starts your command with the secrets added to its environment, writing nothing to disk:',
      execOutputDesc:
        'The summary goes to stderr, so it never mixes with the output of your command, which reads the values as ordinary environment variables.',
      whenTitle: 'Which one to use',
      whenItems: [
        'Use envilder exec when you start the process yourself: npm scripts, tests, migrations. It writes no file; if you already pulled a .env, delete it when you switch. A missing or unreadable secret stops the command before it starts (exit code 125).',
        'Use a .env file when a tool reads the file by path or you cannot wrap its start command: Docker Compose env_file, an IDE run configuration, a framework that loads .env itself. A missing secret is only a warning in this mode, so check the summary (2/3 instead of 3/3).',
      ],
      errorsTitle: 'Common errors',
      thMessage: 'Message',
      thFix: 'Fix',
      errVaultFix:
        'Add "vaultUrl": "https://<vault-name>.vault.azure.net" to $config in envilder.json, or pass --vault-url. With --no-map-update on push, also pass --provider=azure.',
      errCollisionFix:
        'Two references in the map file resolve to the same Key Vault secret. Use one reference per secret.',
      errNotFoundFix:
        'The secret does not exist in that vault. Check the name after the rule above. Pull skips it and still exits with 0, so read the 2/3 in the summary; exec stops with 125.',
      errNoMapFix:
        'Run envilder from the directory that holds envilder.json, or pass --map=path/to/file.json.',
      errorsOther:
        'Any other failure, such as missing Azure credentials or access denied on the vault, stops the run. Pull lists each affected variable with its masked reference and the reason, leaves the .env file untouched and exits with 1. Exec exits with 125 without starting your command. Run az login again, or check your role on the vault.',
      errorsMore:
        'Every message of pull mode is listed in the pull mode reference.',
      saasTitle: 'When a SaaS secrets manager is the better fit',
      saasDesc:
        'This guide fits a team that already keeps secrets in Azure Key Vault and wants them in local development without adding a product. The Envilder CLI reads and writes Key Vault and AWS SSM, nothing else, and it has no dashboard or rotation of its own. A hosted manager such as Doppler or Infisical may suit you better when:',
      saasItems: [
        'Your secrets are not in Key Vault yet and you want one place to manage them, with a web interface for people who do not use a terminal.',
        'You need workflows around the secrets themselves, such as approvals, per-environment syncing to many platforms or rotation, and prefer a product that provides them.',
        'You do not want to run Azure access control for every developer who needs a local .env.',
      ],
      saasFair:
        'Those products are good tools for those jobs. If Key Vault is already your source of truth, Envilder keeps it that way.',
      relatedTitle: 'Related pages',
      relatedAzure: 'Azure Key Vault provider setup: access models and roles',
      relatedPull: 'Pull mode reference',
      relatedPush: 'Push mode reference',
      relatedExec: 'envilder exec reference',
      relatedMap: 'Map file reference',
    },
    alternatives: {
      whatTitle: 'What Envilder is, and what it is not',
      whatItems: [
        'A map file, envilder.json, that lists each variable and the AWS SSM parameter or Azure Key Vault secret it comes from. It is committed to Git without any value.',
        'A CLI, a GitHub Action and .NET, Python and Node.js SDKs that read those values from your own vault and hand them to your command, your job or your process.',
        'Not a vault. The values stay in AWS SSM Parameter Store or Azure Key Vault, and AWS or Azure keep deciding who can read them.',
        'Not a hosted service, a dashboard, a rotation engine or a Kubernetes operator.',
      ],
      tableTitle: 'At a glance',
      tableDesc:
        'Where each tool keeps secret values, and how it relates to AWS SSM Parameter Store and Azure Key Vault.',
      thTool: 'Tool',
      thKind: 'What it is',
      thValues: 'Where the values live',
      thSsm: 'AWS SSM Parameter Store',
      thKeyVault: 'Azure Key Vault',
      rows: [
        {
          tool: 'Envilder',
          kind: 'Mapping and resolution layer: CLI, GitHub Action and SDKs',
          values: 'In your AWS SSM or Azure Key Vault',
          ssm: 'Reads and writes directly',
          keyVault: 'Reads and writes directly',
        },
        {
          tool: 'Doppler',
          kind: 'Hosted secrets manager with a dashboard and a CLI',
          values: 'In Doppler',
          ssm: 'Sync target: Doppler writes a copy',
          keyVault: 'Sync target: Doppler writes a copy',
        },
        {
          tool: 'Infisical',
          kind: 'Open source platform, on Infisical Cloud or self-hosted',
          values: 'In Infisical',
          ssm: 'Sync target: Infisical writes a copy',
          keyVault: 'Sync target: Infisical writes a copy',
        },
        {
          tool: 'chamber',
          kind: 'CLI for AWS',
          values: 'In AWS SSM Parameter Store by default',
          ssm: 'Reads and writes directly (default backend)',
          keyVault: 'Not listed as a backend',
        },
        {
          tool: 'SOPS',
          kind: 'Editor of encrypted files',
          values: 'In the encrypted files',
          ssm: 'Not applicable',
          keyVault: 'One of the supported encryption backends',
        },
        {
          tool: 'dotenvx',
          kind: 'Encrypts .env files',
          values: 'In the encrypted .env file, with the key kept apart',
          ssm: 'Not applicable',
          keyVault: 'Not applicable',
        },
        {
          tool: 'varlock',
          kind: 'Checks a schema of your variables, then loads the values from plugins',
          values: 'In the source you choose, such as 1Password, AWS or Azure',
          ssm: 'Reads through its AWS plugin',
          keyVault: 'Reads through its Azure plugin',
        },
        {
          tool: '1Password CLI',
          kind: 'Password manager with a CLI',
          values: 'In 1Password',
          ssm: 'Not applicable',
          keyVault: 'Not applicable',
        },
      ],
      tableNote:
        'A sync target is a store that receives a copy of values kept in the tool. Not applicable means the tool does not work with that kind of store.',
      toolsTitle: 'When to choose another tool',
      tools: [
        {
          title: 'Doppler',
          desc: 'Doppler is a hosted secrets manager. Secrets live in Doppler projects and configs, and its CLI injects them with doppler run. Its integrations can sync them into AWS Parameter Store and Azure Key Vault, so those stores receive a copy while Doppler stays the place where people edit. Envilder has no store of its own: it reads the AWS or Azure store directly.',
          chooseTitle: 'Choose Doppler instead when:',
          choose: [
            'You want a web dashboard where people manage secrets per project and environment.',
            'You need secret rotation. Doppler documents rotated secrets for services such as AWS IAM users and databases.',
            'You want change requests, activity logs, SAML single sign-on or SCIM provisioning built into the product.',
            'You want one place that feeds many platforms, not only AWS and Azure.',
          ],
        },
        {
          title: 'Infisical',
          desc: 'Infisical describes itself as an open source security infrastructure platform. Its repository is MIT licensed except for the ee directories, which hold features that need an Infisical license. It stores secrets itself, on Infisical Cloud or self-hosted, and its Secret Syncs push them to destinations such as AWS Parameter Store and Azure Key Vault.',
          chooseTitle: 'Choose Infisical instead when:',
          choose: [
            'You want an open source vault with a dashboard that you can host yourself.',
            'You need secret rotation, dynamic secrets, secret versioning with point-in-time recovery or approval workflows.',
            'You want a Kubernetes operator, or an agent that injects secrets without code changes.',
            'You want secret scanning, certificates or privileged access in the same platform.',
          ],
        },
        {
          title: 'chamber',
          desc: 'chamber, from Segment, is a CLI that stores secrets in AWS SSM Parameter Store, with AWS Secrets Manager and S3 as other backends (its README marks S3 as experimental). chamber exec loads every secret under one or more services into the environment of a command. It is the closest tool to Envilder for AWS: no extra store. It works with AWS only and picks secrets by service name, where Envilder lists each variable and its path in a reviewable map file and also supports Azure Key Vault.',
          chooseTitle: 'Choose chamber instead when:',
          choose: [
            'You only use AWS and want every secret under a service loaded without listing them one by one.',
            'You want AWS Secrets Manager as the backend. Envilder does not support it.',
            'You want its list, history, tag and find commands to inspect the store from a terminal.',
          ],
        },
        {
          title: 'SOPS',
          desc: 'SOPS is an editor of encrypted files in YAML, JSON, ENV, INI and binary formats. It encrypts with AWS KMS, GCP KMS, Azure Key Vault, HuaweiCloud KMS, age or PGP, and is a CNCF sandbox project under the Mozilla Public License 2.0. The values live in the encrypted file itself, so there is no separate secret store to read from. With Envilder the repository holds names and paths, never values, not even encrypted ones.',
          chooseTitle: 'Choose SOPS instead when:',
          choose: [
            'You want secrets committed to Git in encrypted form and versioned together with the code.',
            'You need to encrypt whole configuration files in formats such as YAML or JSON, not only variables.',
            'You already work with age or PGP keys, or with a key service such as AWS KMS or Azure Key Vault, and want no secret store.',
          ],
        },
        {
          title: 'dotenvx',
          desc: 'dotenvx encrypts the values of .env files so that the encrypted file can be committed to Git. A private key, kept in .env.keys or in the DOTENV_PRIVATE_KEY environment variable, decrypts them when dotenvx run starts your command. Its README does not list AWS SSM or Azure Key Vault as sources.',
          chooseTitle: 'Choose dotenvx instead when:',
          choose: [
            'You want secrets to travel with the code in Git and be unlocked by one private key at run time.',
            'You do not have, or do not want to use, an AWS or Azure account for secrets.',
            'You want to keep a .env workflow that works with any language.',
          ],
        },
        {
          title: 'varlock',
          desc: 'varlock describes your variables in a .env.schema file, with types, validation and which ones are sensitive. varlock run starts your command with the values, which plugins can read from 1Password, Infisical, AWS Secrets Manager, AWS SSM Parameter Store, Azure Key Vault, Google Cloud, HashiCorp Vault and others. It overlaps with Envilder in reading from AWS and Azure. Envilder keeps the list as plain JSON, writes secrets to the store too, and has SDKs for .NET and Python.',
          chooseTitle: 'Choose varlock instead when:',
          choose: [
            'You want each variable checked for type and format before the app starts.',
            'Your values live in a source that Envilder does not read, such as AWS Secrets Manager, Google Cloud or HashiCorp Vault.',
            'You want it to scan files for leaked values or hide them in logs.',
          ],
        },
        {
          title: '1Password CLI',
          desc: 'The 1Password CLI reads secrets from your 1Password account. op run starts a command with the values that an environment file points to, and service accounts cover CI. The values live in 1Password, so AWS or Azure are not needed.',
          chooseTitle: 'Choose 1Password instead when:',
          choose: [
            'Your team already uses 1Password and has no AWS or Azure account.',
            'You want people to manage application secrets in the same app as their own passwords.',
          ],
        },
      ],
      notTitle: 'When not to choose Envilder',
      notDesc:
        'Envilder is a good fit when AWS SSM Parameter Store or Azure Key Vault already holds your secrets and you want one reviewable map over them. It is the wrong tool when:',
      notItems: [
        'You need a dashboard where people who do not use a terminal manage secrets. Envilder has no UI: values change in the AWS or Azure console, or with envilder --push.',
        'You need secret rotation or dynamic secrets. Envilder reads and writes values; it does not rotate them.',
        'You need a hosted vault, or you have no AWS or Azure account. Envilder only reads vaults you already run.',
        'You want secrets committed to Git in encrypted form. Envilder commits names and paths only, so SOPS or dotenvx fit better.',
        'You need a controller that syncs secrets into native Kubernetes Secret objects. Envilder resolves values in a job or a process and ships no operator.',
        'You need a backend other than AWS SSM Parameter Store or Azure Key Vault. AWS Secrets Manager and Google Cloud Secret Manager are not available.',
        'You need approval workflows, change history or audit logs inside the tool. Envilder adds none of its own: use what AWS or Azure provide.',
      ],
      modesTitle: 'Choose the mode: where should secrets be resolved?',
      modesDesc:
        'The same envilder.json works in every mode, so the choice is about where the values are needed, not about the map file.',
      thScenario: 'Scenario',
      thUse: 'Use',
      thWhy: 'Why',
      modeRows: [
        {
          scenario: 'Local development',
          use: 'envilder exec',
          why: 'Starts your command with the values in its environment and writes no .env file. Pull to a .env file only when a tool needs one.',
        },
        {
          scenario: 'CI/CD on GitHub',
          use: 'The GitHub Action',
          why: 'After a separate OIDC sign-in step (configure-aws-credentials or azure/login), exports the values, with log masking, to the later steps of the job.',
        },
        {
          scenario:
            'AWS Lambda, Azure Functions, Container Apps, ECS/Fargate and App Service',
          use: 'The SDKs for .NET, Python and Node.js',
          why: 'Resolve the values inside the application at start-up, with the identity the platform gives it, such as an IAM role or a managed identity. No file and no extra process.',
        },
      ],
      modesNote:
        'Teams that deploy to serverless functions or managed containers without a platform team can use the SDKs as they are: there is nothing to install on the host.',
      commentLocal:
        '# Local development: values only in the command environment',
      commentFile: '# When a tool needs a .env file',
      sourcesTitle: 'Sources',
      sourcesDesc:
        'Statements about other tools come from their official documentation, read in November 2026 (varlock and the 1Password CLI, in January 2027). Products change, so check their pages for the current state.',
      sources: [
        {
          label: 'Doppler: CLI guide',
          href: 'https://docs.doppler.com/docs/cli',
        },
        {
          label: 'Doppler: AWS Parameter Store',
          href: 'https://docs.doppler.com/docs/aws-parameter-store',
        },
        {
          label: 'Doppler: Azure Key Vault',
          href: 'https://docs.doppler.com/docs/azure-key-vault',
        },
        {
          label: 'Doppler: documentation index',
          href: 'https://docs.doppler.com/llms.txt',
        },
        {
          label: 'Infisical: README',
          href: 'https://github.com/Infisical/infisical#readme',
        },
        {
          label: 'Infisical: AWS Parameter Store sync',
          href: 'https://infisical.com/docs/integrations/secret-syncs/aws-parameter-store',
        },
        {
          label: 'Infisical: Azure Key Vault sync',
          href: 'https://infisical.com/docs/integrations/secret-syncs/azure-key-vault',
        },
        {
          label: 'chamber: README',
          href: 'https://github.com/segmentio/chamber#readme',
        },
        {
          label: 'SOPS: documentation',
          href: 'https://getsops.io/docs/',
        },
        {
          label: 'dotenvx: README',
          href: 'https://github.com/dotenvx/dotenvx#readme',
        },
        {
          label: 'varlock: README',
          href: 'https://github.com/dmno-dev/varlock#readme',
        },
        {
          label: 'varlock: plugins',
          href: 'https://varlock.dev/plugins/overview/',
        },
        {
          label: '1Password CLI: environment variables',
          href: 'https://www.1password.dev/cli/secrets-environment-variables',
        },
      ],
      relatedTitle: 'Related',
      related: [
        {
          path: '/docs/getting-started/',
          label: 'Get started with Envilder',
        },
        {
          path: '/docs/guides/ssm-to-env/',
          label: 'Load AWS SSM parameters into a .env file',
        },
        {
          path: '/docs/guides/azure-key-vault-to-env/',
          label: 'Sync Azure Key Vault secrets into a .env file',
        },
        {
          path: '/docs/guides/github-actions-ssm/',
          label: 'Load AWS SSM parameters in GitHub Actions',
        },
        {
          path: '/docs/cli/exec/',
          label: 'envilder exec reference',
        },
        {
          path: '/docs/github-action/',
          label: 'GitHub Action reference',
        },
        {
          path: '/docs/sdks/dotnet/',
          label: '.NET SDK',
        },
        {
          path: '/docs/sdks/python/',
          label: 'Python SDK',
        },
        {
          path: '/docs/sdks/nodejs/',
          label: 'Node.js SDK',
        },
      ],
    },
    guideGithubActionsSsm: {
      flowTitle: 'How it works',
      flowItems: [
        'The job asks GitHub for an OIDC token. aws-actions/configure-aws-credentials exchanges it for short-lived credentials of an IAM role that trusts only your repository and branch. No AWS access key is stored in GitHub.',
        'The Envilder Action reads envilder.json and calls ssm:GetParameter, with decryption, once per variable, using those credentials. It does not sign in to AWS itself.',
        'Each value is registered with GitHub log masking and then exported to the environment of every later step of the same job.',
      ],
      prereqTitle: 'Prerequisites',
      prereqItems: [
        'Parameters in SSM Parameter Store, in one account and region. SecureString parameters work: the action reads them with decryption.',
        'An IAM OpenID Connect identity provider for token.actions.githubusercontent.com in that account, with audience sts.amazonaws.com. It is created once per account.',
      ],
      prereqMapDesc:
        'An envilder.json committed to the repository, with one entry per variable, each pointing to a parameter name:',
      prereqMapNote:
        'To create the parameters and this file from scratch, follow the',
      prereqMapLink: 'SSM to .env guide',
      iamTitle: 'Create the IAM role',
      iamTrustDesc:
        'The trust policy lets GitHub assume the role for the audience sts.amazonaws.com and for one subject only: the main branch of this repository. Replace the account ID, the organization and the repository:',
      iamTrustNote:
        'A job that targets a GitHub environment, a tag or a pull request sends a different sub, and so do repositories that use immutable subject claims. The GitHub Action reference lists each form.',
      iamTrustLink: 'GitHub Action reference: environments and OIDC subjects',
      iamPolicyDesc:
        'Attach a permissions policy that allows only what Envilder calls: ssm:GetParameter, once per variable, on the parameters of this application. It never lists, writes or deletes parameters.',
      iamPolicyNote:
        'Parameters encrypted with the default aws/ssm key need nothing more. Add kms:Decrypt on the key only if they use a customer managed KMS key. The ARN must carry the region of the parameters.',
      workflowTitle: 'Add Envilder to the workflow',
      workflowDesc:
        'Sign in with configure-aws-credentials first, then run the action. The job needs id-token: write to request the OIDC token. Every later step reads DB_PASSWORD and API_TOKEN as ordinary environment variables:',
      commentOidc: 'Lets the job request an OIDC token',
      commentUse: 'DB_PASSWORD and API_TOKEN are set in this step',
      workflowOutputDesc:
        'The step log lists each variable with a masked value and ends with this line:',
      workflowProviderNote:
        'provider: aws is written out on purpose. Without it, the provider comes from $config.provider in the map file and defaults to aws. The input overrides the map file, so this job reads SSM even if the file also names another provider.',
      workflowRegionNote:
        'The region comes from aws-region on the credentials step, which exports AWS_REGION and AWS_DEFAULT_REGION. Envilder reads AWS_REGION first, then AWS_DEFAULT_REGION, and ends at us-east-1 when it finds none. A parameter stored in another region is reported as not found.',
      workflowScopeNote:
        'The values reach later steps through the GITHUB_ENV file of the runner, so every later step of this job can read them, including third-party actions. Other jobs get nothing: run the action in each job that needs the values.',
      inputsNote:
        'This workflow sets only map-file and provider. The other inputs and the output are described in the',
      inputsLink: 'GitHub Action reference',
      modesTitle: 'When only one step needs the secrets',
      modesDesc:
        'The default shares the values with the rest of the job. Two inputs narrow that.',
      modeCommandTitle: 'Run one command',
      modeCommandDesc:
        'With command, the action runs it with bash, and the secrets exist only for that command and the processes it starts. Later steps do not see them, and the step ends with the exit code of the command. If a parameter is missing or empty, the command does not start.',
      modeCliDesc:
        'The same with the CLI in a run step needs Node.js 22.12 or later, so set it up first:',
      modeCliNote:
        'The CLI resolves the same map file and exits with 125, without starting your command, when a parameter cannot be read. Keep its stderr in the step log: it carries the mask registrations. The Action needs no setup step and runs the version bundled with its tag, while npx envilder downloads the latest published CLI unless you pin one with npx envilder@<version>.',
      modeFileTitle: 'Write a file for a tool that needs one',
      modeFileDesc:
        'Some tools read a file instead of the environment, for example docker compose --env-file. Use env-file and put it under runner.temp, outside the workspace. The env-file-path output returns the path you passed:',
      modeFileNote:
        'This mode writes the values in plain text on the runner: never upload that file as an artifact or cache it. A missing parameter is only a warning here, so check that the summary counts every variable. env-file and command cannot be combined.',
      modesMore: 'GitHub Action reference: choosing a mode',
      maskTitle: 'What is masked in the logs',
      maskDesc:
        'GitHub hides a value in the log only after something registers it. This is what the action and the CLI do:',
      maskItems: [
        'The Action registers every value it reads with an ::add-mask:: workflow command, in all three modes. In the default and command modes it waits until the registrations are written before it exports the values or starts your command, and it stops without exporting anything if one registration fails.',
        'Envilder prints each variable with a starred value: a value longer than 10 characters keeps its last three characters, a shorter one is fully starred. Parameter paths keep their last three characters too.',
        'Masking compares the exact text. A transformed copy of a value, for example base64 encoded, is not recognized and is printed in clear. Masking only affects the log: it does not protect a file, an artifact or a cache.',
        'Errors that come from AWS are printed as AWS returned them and can contain the full parameter ARN.',
      ],
      maskCliNote:
        'If you run the CLI yourself instead of the Action, envilder exec registers the masks when GITHUB_ACTIONS is true. Plain envilder, which writes a .env file, registers no mask in a workflow and prints the last three characters of long values. In CI, prefer the Action or envilder exec.',
      errorsTitle: 'Common errors',
      thMessage: 'Message',
      thFix: 'Fix',
      errAssumeFix:
        'Printed by configure-aws-credentials, before Envilder runs. The sub or aud in the trust policy does not match the token, or the identity provider is missing in this account. The sub changes with the branch, tag, pull request or environment of the run.',
      errIdTokenLabel: 'The credentials step fails while getting an ID token',
      errIdTokenFix:
        'The job lacks id-token: write, so GitHub gives it no OIDC token. Add it at the workflow or job level, together with contents: read. The exact wording depends on the version of the action, so look for a message about the ID token.',
      errRegionFix:
        'configure-aws-credentials always requires aws-region. Set it on that step: it also sets the region Envilder uses.',
      errNoCredsFix:
        'Shown under WHY? in the Envilder log. No credentials reached Envilder: the credentials step is missing, comes after the Envilder step or is in another job. Credentials do not carry over between jobs.',
      errDeniedFix:
        'The role was assumed but its policy does not cover that parameter. Compare the Resource ARN, region included, with the parameter in the message. A similar message about kms:Decrypt means the role or the key policy lacks that permission.',
      errNotFoundFix:
        'The reason shown under WHY? when GetParameter finds no such parameter. Check the name, and compare the region on the identity line with the region of the parameter. The step fails in the default and command modes, and only warns with env-file.',
      errBothFix: 'Set only one of the two inputs.',
      errBlockedFix:
        'A mapped variable is one of the names the runner does not let GITHUB_ENV set. Rename the variable, or use command or env-file.',
      errorsMore:
        'More cases, including expired credentials and Azure, are in the',
      altTitle: 'Compared with other ways to read SSM in a workflow',
      altDesc:
        'The plain alternative is a run step with the AWS CLI, which is preinstalled on GitHub-hosted Ubuntu runners, after the credentials step. For one or two parameters it works:',
      altComment: 'Mask every line of the value before anything can print it',
      altPoints: [
        'Each parameter needs its own command, and the names live in the workflow instead of in a map file that developers also use locally with the CLI.',
        'You must mask the value before you write it, and a value with a newline cannot use the NAME=value form: GITHUB_ENV needs its multiline delimiter syntax.',
        '--with-decryption is easy to forget: without it a SecureString comes back as ciphertext.',
      ],
      altFair:
        'For one or two parameters the script is shorter and needs no extra action. Envilder starts to pay off with several variables, a map file shared with local development, and a step that fails when any parameter is missing.',
      altMarketplace:
        'Other actions on the GitHub Marketplace also read SSM parameters. Before choosing one, check what it masks, which IAM actions it needs (GetParameter or GetParametersByPath), whether a missing parameter fails the step, and how it is versioned and maintained. For Envilder the answers are every value, ssm:GetParameter only, and yes in the default and command modes. This guide does not compare other actions one by one.',
      relatedTitle: 'Related pages',
      relatedGha:
        'GitHub Action reference: every input, the three modes and Azure',
      relatedAws: 'AWS SSM provider setup',
      relatedSsm: 'SSM to .env guide: create the parameters and the map file',
      relatedExec: 'envilder exec reference',
      relatedMap: 'Map file reference',
    },
    guideDotnetParameterStore: {
      paramsTitle: 'Create the parameters',
      paramsDesc:
        'Both approaches read the same two parameters. Create them with the AWS CLI in the region your app will use (the values are test values; Api/Token is a plain String and Database/Password a SecureString):',
      paramsNote:
        'The names are chosen so that both approaches produce the same configuration keys: /my-app/dev/Database/Password becomes Database:Password either way, so the code that reads the values does not change when you switch.',
      officialTitle: 'Option 1: the AWS provider',
      officialInstallDesc:
        'Amazon.Extensions.Configuration.SystemsManager is the Systems Manager provider that AWS publishes in the aws/aws-dotnet-extensions-configuration repository. It also covers AppConfig. The snippets in this section compile against version 7.1.1, which targets netstandard2.0 and net8.0.',
      officialProgramDesc:
        'Pass the path prefix to AddSystemsManager. The provider loads every parameter below it:',
      officialProgramComment:
        'Loads every parameter under the prefix and drops the prefix from the keys',
      officialKeysDesc:
        'The prefix is stripped from the parameter name and each / becomes a : in the configuration key:',
      thParameter: 'Parameter name',
      thKey: 'Configuration key',
      officialKeysNote:
        'Because the keys do not contain the prefix, moving from /my-app/dev/ to /my-app/prod/ changes one string and nothing else.',
      officialOptionsDesc:
        'Other settings go through other overloads of AddSystemsManager. This block sets the AWS profile and region in code and reloads every five minutes, then loads only a list of names:',
      officialOptionsCommentReload:
        'Profile and region in code, reload every five minutes',
      officialOptionsCommentNames:
        'Only these parameters, read with GetParameters instead of GetParametersByPath',
      officialOptionsItems: [
        'reloadAfter is a TimeSpan after which the provider reloads in a background task. Without it the provider does not reload.',
        'The overload that takes a list of names calls GetParameters, in batches of ten, instead of GetParametersByPath. The README says this can reduce throttling.',
        'The AWS client settings can also come from AWSOptions in the AWS section of the configuration (Profile, Region), as the README describes.',
        'The options object, SystemsManagerConfigurationSource, also has an Optional flag and an OnLoadException callback. They decide what a failed load does, so read the repository before you rely on them.',
      ],
      officialIamDesc:
        'The README grants ssm:GetParametersByPath on the parameter ARN of the prefix followed by *. The provider requests values with decryption, so a SecureString also needs kms:Decrypt on its key:',
      officialIamNotes: [
        'If you load by name with the overload above, the call is GetParameters, which the README policy example does not list. Grant ssm:GetParameters on the same ARN for that case.',
        'Adjust the region, the account ID and the key ID to your own.',
      ],
      envilderTitle: 'Option 2: the Envilder .NET SDK',
      envilderInstallDesc:
        'Envilder is a NuGet package that reads a JSON map file and exposes the values as IConfiguration keys. It targets netstandard2.0, so it runs on any in-support .NET release.',
      envilderMapDesc:
        'List each variable with the full name of its parameter. A / in a key becomes a : in the configuration key, and the provider is aws unless the file says otherwise:',
      envilderProgramDesc:
        'Then add the map file to the configuration builder:',
      envilderProgramComment: 'Loads the variables listed in envilder.json',
      envilderBehaviourTitle: 'How it behaves',
      envilderBehaviourItems: [
        'The map file is read when you call AddEnvilder: a missing file throws FileNotFoundException and a key with characters outside letters, digits, _ . - and / throws FormatException.',
        'Values are read once, when the configuration is built, with one GetParameter call per variable and decryption on, so SecureString values come back in plain text. There is no reload.',
        'A parameter that does not exist is skipped without an error. The key is absent from IConfiguration, and an appsettings value for the same key stays in effect, so check the keys you depend on.',
        'Any other failure stops the build with an exception: an unreachable endpoint, access denied, an expired SSO session (SsoSessionExpiredException) or expired credentials (ExpiredCredentialsException).',
        'The same envilder.json works with the Envilder CLI, with envilder exec and with the GitHub Action, so scripts and pipelines read the same list of variables.',
      ],
      envilderProviderNote:
        'The map file picks the provider. With "provider": "azure" and a "vaultUrl" in $config, the same C# reads Azure Key Vault secrets and authenticates with DefaultAzureCredential. "profile" selects an AWS named profile. A vaultUrl with the AWS provider, or a profile with Azure, throws InvalidOperationException.',
      envilderRegionNote:
        'Set AWS_REGION yourself rather than relying on a default. With a profile, Envilder uses the profile region first, then AWS_REGION or AWS_DEFAULT_REGION, and ends at us-east-1 when it finds none of them.',
      envilderIamDesc:
        'Envilder calls ssm:GetParameter with decryption once per mapped parameter, so it needs the policy below, the same one as in the SSM to .env guide:',
      envilderIamNote:
        'It needs no list permission, and it grants only the parameters you can name.',
      layerTitle: 'Keep non-secret settings in appsettings.json',
      layerDesc:
        'Both providers are ordinary configuration sources, so the order decides who wins. Add the secrets after appsettings.json and keep only non-secret defaults in the file:',
      layerInstallDesc:
        'AddJsonFile comes from its own package. A console project needs it installed (ASP.NET Core already includes it):',
      layerComment: 'Non-secret defaults first, the parameters on top',
      layerNote:
        'A source added later overrides the ones before it. With Envilder, a key whose parameter does not exist adds nothing, so the appsettings value stays.',
      compareTitle: 'Comparison',
      compareDesc:
        'What each one does, from the official README and source and from the Envilder SDK source:',
      thAspect: 'Aspect',
      thOfficial: 'AddSystemsManager',
      thEnvilder: 'AddEnvilder',
      compareRows: [
        {
          label: 'Package',
          official:
            'Amazon.Extensions.Configuration.SystemsManager (Apache 2.0)',
          envilder: 'Envilder (MIT)',
        },
        {
          label: 'What you list',
          official: 'A path prefix, optionally with names under it',
          envilder: 'One entry per variable with the full parameter name',
        },
        {
          label: 'Key names',
          official: 'The parameter name without the prefix, with : for /',
          envilder: 'The key in the map file, with : for /',
        },
        {
          label: 'AWS calls',
          official:
            'GetParametersByPath (recursive, paged) or GetParameters in batches of ten',
          envilder: 'GetParameter once per variable',
        },
        {
          label: 'IAM actions',
          official:
            'ssm:GetParametersByPath (ssm:GetParameters for names), kms:Decrypt for SecureString',
          envilder: 'ssm:GetParameter, kms:Decrypt for SecureString',
        },
        {
          label: 'SecureString',
          official: 'Decrypted when loaded',
          envilder: 'Decrypted when loaded',
        },
        {
          label: 'Reload while running',
          official: 'Yes, with reloadAfter',
          envilder: 'No, read once when built',
        },
        {
          label: 'New parameter under the prefix',
          official: 'Picked up without a code change',
          envilder: 'Needs a new line in the map file',
        },
        {
          label: 'Other AWS sources',
          official: 'AppConfig, and Secrets Manager through reserved paths',
          envilder: 'None',
        },
        {
          label: 'Azure Key Vault',
          official: 'No',
          envilder: 'Yes, with provider azure in the map file',
        },
        {
          label: 'Same file for CLI and GitHub Action',
          official: 'No',
          envilder: 'Yes',
        },
      ],
      chooseTitle: 'When to choose which',
      chooseOfficialTitle: 'The AWS provider fits when',
      chooseOfficialItems: [
        'Your app runs only on AWS and loads a whole path prefix. The prefix is the contract, and a new parameter under it appears without touching code.',
        'Values must change while the app runs and you want reloadAfter to pick them up.',
        'You already use AppConfig, or Secrets Manager through Parameter Store reserved paths, and want one package for them.',
        'You prefer a package from AWS and no extra tooling.',
      ],
      chooseEnvilderTitle: 'Envilder fits when',
      chooseEnvilderItems: [
        'The same map file must also drive local development (envilder exec or a .env file) and CI (the GitHub Action), so the app, the scripts and the pipelines read one list.',
        'You map variable by variable, with names that do not share one prefix, and want that list in Git.',
        'Azure Key Vault is also in use and you want to switch the provider in the map file instead of the C#.',
      ],
      chooseNote:
        'If you only run on AWS and only need configuration inside the .NET process, the official provider is less to adopt. Envilder pays off when the map file is shared beyond the app.',
      localTitle: 'Try it locally with LocalStack',
      localDesc:
        'You can run both programs without an AWS account. LocalStack emulates Parameter Store, and AWS_ENDPOINT_URL makes the AWS SDK for .NET send its calls there. The output below was produced with localstack/localstack:4.14.0, which starts without an auth token. Newer images need LOCALSTACK_AUTH_TOKEN.',
      localWarn:
        'Set all five variables in the same shell (AWS CLI v1 reads AWS_DEFAULT_REGION, not AWS_REGION), and run the aws ssm put-parameter commands from the first section in it. Without AWS_ENDPOINT_URL, both providers call real AWS with the dummy credentials and fail.',
      statusSet: 'set',
      statusMissing: 'missing',
      localOutputDesc:
        'Each program prints only whether a value is set, so no secret reaches the console. Both print the same:',
      localMissingNote:
        'The two differ when a parameter is missing. With the map file entry "Stripe/Key": "/my-app/dev/Stripe/Key" for a parameter that does not exist, Envilder skips it and the key reads as missing, while the prefix approach simply has no such key. In both cases a failure to reach AWS throws.',
      relatedTitle: 'Related pages',
      relatedSdk: '.NET SDK reference',
      relatedSsm: 'Load SSM parameters into a .env file',
      relatedGha: 'Load SSM parameters in GitHub Actions',
      localTestsDesc:
        'To run a whole test suite this way, with dotnet test started through envilder exec, see',
      relatedLocalstack:
        'Run integration tests against LocalStack without a .env file',
      relatedAlternatives: 'Envilder and its alternatives',
      relatedAws: 'AWS SSM provider setup',
      relatedMap: 'Map file reference',
    },
    guideLocalstackIntegrationTests: {
      flowTitle: 'How it works',
      flowItems: [
        'LocalStack runs an emulator of AWS Systems Manager Parameter Store (SSM) in a Docker container, with its gateway on port 4566.',
        'Envilder reads a map file and calls ssm:GetParameter, with decryption, once per variable. The AWS SDK inside Envilder sends those calls to LocalStack because AWS_ENDPOINT_URL points there.',
        'Envilder starts your test command with the values in its environment. If any parameter is missing, empty or unreadable, the command does not start and Envilder exits with 125.',
        'In this mode Envilder reads and writes no .env file.',
      ],
      prereqTitle: 'Prerequisites',
      prereqItems: [
        'Docker, to run LocalStack.',
        'Node.js 22.12 or later, because the Envilder CLI is a Node.js package. This applies to .NET and Python projects too: only the test command is yours. Install the CLI with npm install -g envilder, or prefix the envilder commands below with npx.',
        'A test command that reads its configuration from environment variables, such as npm test, dotnet test or pytest.',
      ],
      startTitle: 'Start LocalStack',
      startDesc:
        'Start the container and publish the gateway port. The auth token is passed from your shell without being written in the command:',
      startComposeDesc: 'The same with Docker Compose:',
      startTokenNote:
        'Recent LocalStack images do not start without an auth token. When this guide was written, localstack/localstack and localstack/localstack:stable (version 2026.10.7) exited at startup with License activation failed. LocalStack announced the change with the 2026.03.0 release, and CI runs need a CI auth token. Check the LocalStack pricing page for the plan that fits your use.',
      startOldNote:
        'Releases published before that change still start without a token. The output on this page was produced with localstack/localstack:4.14.0, started with docker run and no token. It predates the change, so treat it as a stopgap rather than a default.',
      startHealthNote:
        'LocalStack answers on http://127.0.0.1:4566/_localstack/health when it is ready.',
      pointTitle: 'Point Envilder at LocalStack',
      pointDesc:
        'Envilder has no LocalStack option, and the map file has no endpoint field: $config accepts only provider, vaultUrl and profile. Envilder passes no endpoint to its AWS client, so the AWS SDK for JavaScript that the CLI uses applies its own resolution, and that reads AWS_ENDPOINT_URL from the environment. Set four variables in the shell that runs Envilder:',
      pointItems: [
        'AWS_ENDPOINT_URL: the LocalStack gateway, http://127.0.0.1:4566.',
        'AWS_REGION: any region. Seeding and reading must use the same one, because parameters are stored per region. Envilder reads AWS_REGION first, then AWS_DEFAULT_REGION, and ends at us-east-1 when it finds neither. The examples also set AWS_DEFAULT_REGION to the same value, because some SDKs your tests use (such as boto3) read only that one.',
        'AWS_ACCESS_KEY_ID and AWS_SECRET_ACCESS_KEY: dummy values such as test. LocalStack accepts any credentials, but the SDK still needs some.',
      ],
      pointBashDesc: 'In bash or zsh:',
      pointPowershellDesc: 'In PowerShell:',
      pointRealAwsWarn:
        'Set all four in the same shell. Without AWS_ENDPOINT_URL, Envilder calls real AWS with the dummy credentials and fails with The security token included in the request is invalid. Keep the dummy credentials anyway: a typo in the endpoint can then never reach a real account.',
      pointGitBashNote:
        'In Git Bash on Windows, an argument that starts with / such as --secret-path=/my-app/test/db-password is rewritten into a Windows path before Envilder sees it, so the push uses a wrong name: C:/Program Files/Git/.... Set MSYS_NO_PATHCONV=1 first, or use PowerShell.',
      seedTitle: 'Seed the test parameters',
      seedDesc:
        'Write the values Envilder will read. One push per variable creates the parameter in LocalStack and records the mapping in the map file, so you do not write it by hand. --push is written out although a push with --key, --value and --secret-path does not need it:',
      seedOutputDesc:
        'Each push prints the value and the path with asterisks and keeps only their last three characters:',
      seedMapDesc: 'The map file now holds the two mappings:',
      seedMapNote:
        '--map=envilder.test.json and --provider=aws are written out on purpose. With an explicit --map, a push creates this file and never touches an envilder.json your project already has. Pushing a variable that is already mapped leaves the file as it is.',
      seedCommitNote:
        'The map file holds parameter names, not values: commit it, so your team and CI use the same one. The values exist only inside the container, so they are gone when you remove it. Seed again at the start of each run.',
      runTitle: 'Run the tests with envilder exec',
      runDesc:
        'Put envilder exec in front of the test command, with the same --map and --provider. Everything after -- is your command:',
      runCheckDesc:
        'To see what a command receives, run one that prints which variables are set, never their values:',
      runCheckOutputDesc:
        'The first line is Envilder on stderr, the rest is your command. Run the same script without Envilder and both variables are reported as missing: the shell never had them.',
      runInheritNote:
        'Your command inherits the whole environment of the shell, including AWS_ENDPOINT_URL and the dummy credentials. A test that creates its own AWS client in the same process also talks to LocalStack, as long as its SDK reads AWS_ENDPOINT_URL. The .NET and Python SDK acceptance tests of this repository use the same variable.',
      runProviderNote:
        '--provider=aws overrides $config.provider and --map picks the file, so a leftover envilder.json in the folder, or a map file that names Azure, cannot change what this command reads.',
      runExitDesc:
        'Envilder exits with the exit code of your command, so a failing test fails the step or the script that called it. Exit code 125 is Envilder itself: it could not start your command.',
      runMissingTitle: 'A missing secret stops the run',
      runMissingDesc:
        'Exec mode is fail-closed. If the map file lists a parameter that was never seeded, here STRIPE_KEY, the command does not start:',
      runMissingOutputDesc:
        'The exit code is 125. Your tests never run with a half-configured environment, which is the failure that otherwise shows up as a confusing null reference or a missing key deep inside a test.',
      runDiskNote:
        'In exec mode Envilder reads and writes no .env file: the values are resolved once, in memory, and handed to your command through its environment. That covers Envilder only. Your tests, or a tool they start, can still write the values wherever they want.',
      ciTitle: 'Run it in GitHub Actions',
      ciDesc:
        'A service container starts LocalStack next to the job. The variables are set at job level, so every step, including the tests, sees them. The AWS credentials are dummy values: no OIDC role is involved, because nothing reaches a real account:',
      commentWait: 'Wait until LocalStack answers',
      commentSeed: 'Seed the test parameters',
      commentRun: 'Run the tests with the secrets in their environment',
      ciNotes: [
        'The service reads LOCALSTACK_AUTH_TOKEN from a repository secret. Use a CI auth token, and pin the image tag in your own workflow so a new LocalStack release cannot change your pipeline.',
        'This workflow was written from the GitHub Actions and LocalStack documentation and the commands above. Unlike the local flow, it was not run on a hosted runner while writing this guide.',
        'npx envilder downloads the latest published CLI unless you pin one with npx envilder@<version>.',
      ],
      ciMore:
        'For tests that read real SSM parameters in a pipeline, with OIDC instead of dummy credentials, see the',
      ciMoreLink: 'GitHub Actions guide',
      altTitle: 'The in-process alternative: Testcontainers and the SDKs',
      altDesc:
        'If your code calls the Envilder SDK instead of reading environment variables, start LocalStack from the tests themselves. The macalbert/envilder-examples repository has one example per runtime, each with tests for AWS SSM against LocalStack and for Azure Key Vault against LocalStack for Azure:',
      altDotnet: '.NET: xUnit v3 and Testcontainers',
      altPython: 'Python: pytest, Testcontainers and uv',
      altTypescript: 'TypeScript: Vitest and Testcontainers',
      altPoints: [
        'Testcontainers starts and stops the emulators from the test run, so there is no docker run step and no seed command.',
        'The tests build the cloud client themselves, aimed at the emulator, and hand it to the Envilder client. Everything after that line is the code your app runs.',
        'The examples fetch the LocalStack auth token with Envilder from your own AWS account and pass it to the containers, so no token sits in a .env file or in the pipeline.',
      ],
      altChoose:
        'Use envilder exec when your application reads environment variables and you want no change in test code. Use the SDK and Testcontainers when the application itself resolves a map file and you want the tests to own the emulator lifecycle.',
      errorsTitle: 'Common errors',
      thMessage: 'Message',
      thFix: 'Fix',
      errTokenFix:
        'The request reached real AWS. AWS_ENDPOINT_URL is not set in the shell that runs Envilder, or it is set in another terminal.',
      errRefusedFix:
        'Nothing listens on that address. LocalStack is not running, is still starting, or publishes another port. Check docker ps and the health URL.',
      errCredsFix:
        'No credentials reached Envilder. Set AWS_ACCESS_KEY_ID and AWS_SECRET_ACCESS_KEY, even to dummy values.',
      errNotFoundFix:
        'The parameter was not seeded in this LocalStack, or was seeded in another region. Seed it again, and compare the path and AWS_REGION with the push.',
      errorsMore: 'The full list of exit codes and messages is in the',
      errorsMoreLink: 'envilder exec reference',
      relatedTitle: 'Related pages',
      relatedExec:
        'envilder exec reference: options, exit codes and environment',
      relatedGha:
        'GitHub Actions guide: OIDC and real SSM parameters in a workflow',
      relatedSsm: 'SSM to .env guide: create parameters and the map file',
      relatedPush: 'envilder push reference: single-secret push',
      relatedAws: 'AWS SSM provider setup',
      relatedMap: 'Map file reference',
    },
    pushReference: {
      tabAws: 'AWS SSM',
      tabAzure: 'Azure Key Vault',
      prereqTitle: 'Prerequisites',
      prereqItems: [
        'The envilder CLI. Single-secret push records the mapping since 0.16.',
        'Write access to the target: ssm:PutParameter on AWS, or the Set secret permission on Azure Key Vault, for example through the Key Vault Secrets Officer role.',
        'For --push, a map file and a .env file with the values. A single-secret push needs neither: it creates the map file when it is missing.',
      ],
      synopsisTitle: 'Synopsis',
      synopsisDesc:
        'Push has two forms. --push uploads values from a .env file. --key and --secret-path together upload one secret, whose value you type when Envilder asks for it or pass with --value; --push is optional with them, and the docs write it for clarity. There is no push subcommand. --ssm-path is a deprecated alias of --secret-path and prints a warning.',
      thOption: 'Option',
      thDefault: 'Default',
      thDescription: 'Description',
      envTitle: 'Push a .env file',
      envDesc:
        'For each variable the map file declares, Envilder reads its value from the .env file and writes it to the mapped path. Variables in the .env file that the map file does not declare are ignored.',
      optPush: 'Selects push mode. Required for this form.',
      optEnvfile: 'File to read the values from.',
      optMap: 'Map file that lists the variables to push and their paths.',
      optShared:
        'Same as in pull mode: each flag overrides one $config field, and the default provider is aws.',
      envExample:
        'With this map file and .env file, envilder --push writes two secrets and ignores LOG_LEVEL. Expected output with AWS (Azure prints the same lines without the identity line):',
      envRules: [
        'A mapped variable that is missing from the .env file is skipped with a warning. A missing .env file is not an error either: every variable is skipped and the run exits with 0.',
        'Several variables can map to the same path only when they hold the same value. Otherwise Envilder stops before writing anything.',
        'Secrets are written in parallel. Throttling errors are retried up to 5 times with backoff. Any other error stops the run with exit code 1, and secrets already written stay written.',
      ],
      singleTitle: 'Push a single secret',
      singleDesc:
        'Pass the variable name and the secret path, and type the value when Envilder asks for it. Envilder writes the secret and records "NAME": "<path>" in the map file, so the next envilder or envilder exec resolves it. The value is never written to the map file.',
      optKey: 'Variable name, recorded as the key in the map file.',
      optValue:
        'Value to store. It must not be empty. When it is left out, Envilder asks for it.',
      askValue:
        'Without --value, Envilder asks for the value on the terminal and does not show what you type, so it never reaches your shell history (CLI 0.23 or later). An empty answer or Ctrl+C pushes nothing. It does not ask without an interactive terminal or when the CI variable is set: the command fails instead of waiting. A pasted value with several lines, such as a PEM key, is refused: add the mapping to envilder.json, put the value in a .env file and run envilder --push.',
      optSecretPath:
        'Parameter name in AWS SSM, or the secret reference for Key Vault. Recorded as written.',
      optMapSingle:
        'Map file that records the mapping and provides $config. Created when missing; its directory must exist.',
      optNoMapUpdate:
        'Push without reading, creating or updating a map file. Provider and vault then come only from flags.',
      singleExample:
        'In a directory without a map file, push one secret. The command, its expected output and the map file it creates:',
      singleAwsNote:
        'aws is the default provider, so no $config is written. A --profile flag is never written either: the profile is a local credential choice.',
      singleAzureNote:
        'For Azure the new file records $config with provider and vaultUrl, so later runs need no flags. In the vault, the secret is named my-app-dev-api-key.',
      mapRulesTitle: 'How the map file is updated',
      mapRules: [
        'No file: Envilder creates it. A file named envilder.json or envilder.*.json gets no $schema line, because editors already recognise it through SchemaStore; any other name gets one.',
        'The variable is not in the file: the entry is appended, keeping the indentation and line endings of the file (✓ Added API_KEY to envilder.json).',
        'The variable already maps to the same path: the file is not touched (✓ API_KEY already mapped in envilder.json, no changes).',
        'The variable maps to another path: nothing is pushed and Envilder exits with 1.',
        'The file targets another provider or vault than the push: the secret is pushed, the file is left as it is and a warning names both targets.',
        'The map file is written before the secret. If the push fails, Envilder restores the previous file, or deletes the one it created, so the file never lists a secret that was not pushed.',
      ],
      historyTitle: '--value ends up in your shell history.',
      historyDesc:
        'It is a command-line argument: the shell saves it, and it is visible in the process list while the command runs. Use it for test values. For real secrets, leave it out and type the value when Envilder asks, or push from a .env file with --push and delete the file afterwards.',
      storeTitle: 'How values are stored',
      storeAws:
        'Every value is written with PutParameter as a SecureString, with overwrite enabled: a new parameter is created and an existing one gets a new version. Envilder passes no KMS key, so SSM uses the default key of the account.',
      storeAzure:
        "Every value is written with Set Secret, which creates the secret or adds a new version. The secret name is the path with its leading slashes removed and the other slashes turned into hyphens: /my-app/dev/api-key becomes my-app-dev-api-key. Nothing else changes, so a name Key Vault does not accept, for example one with _ or ., fails with Key Vault's own error. Two references that resolve to the same name in one run are an error.",
      errorsTitle: 'Common errors',
      thMessage: 'Message',
      thFix: 'Fix',
      errPartialFix:
        'Pass --key and --secret-path with a non-empty value, and --value when there is no interactive terminal to ask on. To upload a .env file, use --push alone.',
      errConflictFix:
        'Use the path the map file already records, edit the map file by hand, or add --no-map-update.',
      errTargetFix:
        'A warning: the secret was pushed but not recorded. Pass --map with a map file for that target, or align --provider and --vault-url with the file.',
      errValuesFix:
        'Give both variables the same value in the .env file, or map them to different paths. Nothing was pushed.',
      errMissingVarFix:
        'A warning: add the variable to the .env file, or pass --envfile with the right file.',
      errMapDirFix:
        'Create the directory, or pass a --map path inside an existing one. Nothing was pushed.',
      errCollisionFix:
        'Use one reference per Key Vault secret in the map file.',
      errDeniedFix:
        'The credentials work but cannot write that parameter. Allow ssm:PutParameter on its ARN.',
      errVaultFix:
        'With --no-map-update no map file is read: pass --provider=azure together with --vault-url.',
      relatedTitle: 'Related pages',
      relatedMap: 'Map file reference: $config fields and validation rules',
      relatedPull: 'Pull mode: write the pushed secrets to a .env file',
      relatedAzure:
        'Azure Key Vault setup: roles and access policies for reading and writing secrets',
    },
    execReference: {
      tabAws: 'AWS SSM',
      tabAzure: 'Azure Key Vault',
      prereqTitle: 'Prerequisites',
      prereqItems: [
        'The envilder CLI.',
        'A map file and read access to every mapped secret, exactly as for pull mode.',
        'The command to run, on your PATH or given with its path.',
      ],
      synopsisTitle: 'Synopsis',
      separatorTitle: 'Where your command starts: the -- rule',
      separatorDesc:
        'Envilder options come first. Your command starts at the first argument that is not an Envilder option, or right after --. Everything after that is passed to it verbatim, even if it looks like an Envilder option. You only need -- when the command itself starts with -.',
      sepComment1: '# Everything belongs to npm',
      sepComment2: "# --map is Envilder's, the rest is npm's",
      sepComment3: '# --map=x belongs to npm: it comes after the command',
      sepComment4: '# Same as above, with an explicit separator',
      optionsTitle: 'Options',
      thOption: 'Option',
      thDescription: 'Description',
      thMessage: 'Message',
      optMap: 'Path to the map file (default: envilder.json)',
      optProfile: 'AWS CLI profile. Overrides $config.profile',
      optProvider: 'aws or azure. Overrides $config.provider',
      optVault: 'Azure Key Vault URL. Overrides $config.vaultUrl',
      optionsOrderDesc:
        'Envilder options go after exec, never before it. An option written before exec is rejected with exit code 125, and Envilder shows the corrected command:',
      rejectedDesc:
        'Exec mode never reads or writes a .env file and never pushes, so these options are rejected with exit code 125 before any provider call. An unknown option before your command is also an error, so a typo such as --mapp never reaches your command.',
      exampleTitle: 'Example',
      exampleDesc:
        'The map file declares DB_PASSWORD and API_TOKEN, and the shell already exports a DB_PASSWORD of its own. Start the app through Envilder:',
      outputDesc:
        'All Envilder output goes to stderr, so stdout belongs to your command: envilder exec -- node print.js > out.json writes only its output. The summary names your command by program name only, because arguments can carry secrets. With a profile it reads (aws, profile=dev).',
      exitTitle: 'Exit codes',
      exitDesc:
        "Exit codes follow GNU env and docker run, so you can tell an Envilder failure apart from your command's own exit code:",
      thCode: 'Code',
      thMeaning: 'Meaning',
      exitChild: 'Your command exited with code n',
      exitSignal:
        'Your command was killed by signal n (for example, 137 for SIGKILL)',
      exit125:
        'Envilder failed before starting the command: bad options, missing command, no map file, unresolved secrets or expired credentials',
      exit126:
        'The command exists but the operating system refused to run it (for example, Permission denied)',
      exit127: 'The command was not found',
      exitNote: 'Pull and push modes exit with 1 on failure.',
      failTitle: 'Fail-closed resolution',
      failDesc:
        'If any secret is missing, empty or unreadable (for example, access denied), the command does not start: Envilder lists the affected variables with masked paths and exits with 125. Pull mode, by contrast, skips a missing secret. Output when one secret does not exist and another is empty:',
      failRules: [
        'A secret value that contains a NUL byte is rejected, because an environment variable cannot hold one.',
        'On Windows, a map file that declares two names differing only by case (API_KEY and api_key) is rejected before any provider call, because Windows treats them as one variable. On Linux and macOS both are kept.',
        'A map file with no variables is not an error: Envilder prints Map file declares no variables. and starts the command with the inherited environment.',
        'Values are resolved once, before the command starts. A later change in the vault does not reach a running command.',
      ],
      envTitle: 'Environment',
      envDesc:
        'Your command inherits the full environment of the shell that runs Envilder, plus every variable in the map file. The map file wins: when an inherited variable has the same name as a mapped one, your command sees the value from the provider, and Envilder prints the names (never the values) on stderr:',
      envWindows:
        'On Windows names are compared without case: an inherited Path and a mapped PATH are the same variable, the mapped value wins and the command gets a single entry. Values are passed byte for byte, with no quoting, escaping or expansion.',
      noShellDesc:
        "No shell is involved: arguments reach your command as a list. Your own shell still parses the line first, so an unquoted $DB_PASSWORD expands to your shell's value, not the secret, and an unquoted && runs outside envilder exec. For shell features, start a shell explicitly:",
      ssoTitle: 'Expired AWS SSO sessions',
      ssoDesc:
        'When the AWS SSO session has expired and stdin and stderr are a terminal, Envilder offers to run aws sso login, then retries only the secret resolution: your command starts at most once. If you decline, the login fails or there is no terminal (in CI, for example), the exit code is 125. An error after the command has started is never retried.',
      signalsTitle: 'Signals',
      signalsDesc:
        'stdin, stdout and stderr are inherited and the TTY is preserved, so REPLs and prompts work. Ctrl+C in a terminal reaches your command directly. SIGTERM and SIGHUP (from docker stop or Kubernetes, for example) are forwarded, and Envilder waits for the command to exit with no timeout of its own. Only the direct child receives them: a launcher such as npm must stop its own children.',
      ciTitle: 'CI and GitHub Actions',
      ciDesc:
        'In CI, give the job cloud credentials first (for example with OIDC), then run the CLI in a run step. Only that step sees the secrets. The Envilder GitHub Action offers the same behavior through its command input.',
      ghaDesc:
        'When GITHUB_ACTIONS=true, Envilder registers every resolved value with GitHub log masking (::add-mask::) on stderr before your command starts, so values it prints are masked in the job log.',
      ghaNote:
        'Do not redirect the stderr of envilder exec away from the step log (2>/dev/null, for example): the runner reads the masks from it.',
      scriptsTitle: 'package.json scripts',
      scriptsDesc:
        'Put exec in your scripts so everyone starts the project the same way with npm run dev. Add envilder as a dev dependency (npm install --save-dev envilder) so the script finds it in node_modules/.bin:',
      usesTitle: 'Other common uses',
      usesDesc:
        'Any tool that reads its configuration from the environment works the same way. Each line below runs with the secrets of envilder.json:',
      usesComment1:
        '# Containers: -e NAME without a value copies it from the environment',
      usesComment2: '# Integration tests that read tokens from the environment',
      usesComment3: '# Migrations and one-off scripts that need DATABASE_URL',
      usesComment4:
        '# Terraform reads TF_VAR_<name> as the input variable <name>',
      usesComment5: '# Several commands with the same secrets',
      usesNote:
        "Docker Compose reads variable references in compose.yaml from its environment, so no .env file is needed; Docker keeps a container's environment in its metadata until the container is removed. Mark Terraform variables that hold secrets as sensitive.",
      sandboxTitle: 'Not a sandbox.',
      sandboxDesc:
        'Exec mode leaves an existing .env file untouched: delete it yourself when you move from pull. Your command and every process it starts can read the secrets, including any tool or AI agent that runs env through it. Only run commands you trust.',
      examplesDesc:
        'Start LocalStack with its auth token resolved from AWS SSM, or walk through push, pull and exec with npx envilder:',
      errorsTitle: 'Common errors',
      thFix: 'Fix',
      errMissingFix: 'Add the command after exec, or after --.',
      errUnknownFix:
        'Fix the option name. Everything before your command must be an Envilder option; put your own flags after the command.',
      errNoMapFix:
        'Run envilder from the directory that holds envilder.json, or pass --map after exec.',
      errNotFoundFix:
        'Exit code 127. Check the program name and your PATH. On Windows, cmd.exe first prints its own "is not recognized" line.',
      errPermissionFix:
        'Exit code 126. Make the file executable (chmod +x run.sh) or run it through its interpreter (sh ./run.sh).',
      errCaseFix: 'Windows only. Rename one of the two variables.',
      errNulFix:
        'Remove the NUL byte from the secret, or read it in-process with an SDK.',
      relatedTitle: 'Related pages',
      relatedStart:
        'Getting started: push a secret and run an app with envilder exec',
      relatedMap: 'Map file reference: $config fields and validation rules',
      relatedPull:
        'Pull mode: write the same secrets to a .env file when a tool needs one',
      guideLink:
        'Full exec guide on GitHub: Windows details and every error message',
    },
    customProviderGuide: {
      whenTitle: 'When to use it',
      whenDesc:
        'A custom provider replaces the AWS or Azure client that the SDK would build from $config. Two common reasons:',
      whenUnsupported:
        'Your secrets live in a store Envilder does not support yet (HashiCorp Vault, 1Password, a database, an internal API).',
      whenTests:
        'You want to test your startup code against an in-memory fake: no cloud account, no emulator, no environment variables.',
      whenCliNote:
        'Only the runtime SDKs (1.2+) accept a custom provider. The CLI and the GitHub Action support AWS SSM and Azure Key Vault.',
      howTitle: 'How it works',
      howDesc:
        'A provider implements one interface, and optionally a second one for contract validation:',
      howInterface: 'Interface',
      howMethod: 'Method (Node.js · Python · .NET)',
      howUsedFor: 'Used for',
      howResolve:
        'Resolving the values to inject. Missing secrets are left out, not raised.',
      howCheck:
        'Optional. Contract validation: answering exists or missing for each key without reading any value.',
      howMapFile:
        'Pass the instance with withSecretProvider() (with_secret_provider() in Python, WithSecretProvider() in .NET). The SDK no longer builds a provider from $config, but it still validates the map file, so a mistake in the file your app uses in production also fails in tests that use a fake.',
      codeTitle: 'Example',
      codeDesc:
        'An in-memory provider that implements both interfaces, plugged into a load with contract validation:',
      validationTitle: 'Contract validation with a custom provider',
      validationWith:
        'If the provider implements ISecretExistenceChecker, validateContract() and withContractValidation() check every key with it, as with the built-in providers.',
      validationWithout:
        'If it does not, every key is reported as provider_error ("The provider cannot check whether a secret exists."), so a load with contract validation fails instead of passing silently.',
      validationProviderField:
        'The provider field of each key keeps the configured type: the withProvider() override, then $config.provider, then aws.',
      validationLink: 'See the envilder validate reference for every status →',
      examplesTitle: 'Runnable examples',
      examplesDesc:
        'envilder-examples has one example per SDK: a provider over a local file encrypted with AES-256-GCM, with tests for loading, failing at startup on a missing secret, and validating the contract without decrypting anything.',
    },
    validateReference: {
      tabAws: 'AWS SSM',
      tabAzure: 'Azure Key Vault',
      tabRbac: 'Azure RBAC',
      tabPolicy: 'Access policies',
      prereqTitle: 'Prerequisites',
      prereqItems: [
        'The envilder CLI. --offline is available since version 0.18 and the secret existence check since 0.20. --envfile and --format json are available since 0.21, and --envfile compares values without a separate flag since 0.22.',
        'A map file. Without --offline, credentials for the provider and the permissions listed under Permissions.',
      ],
      synopsisTitle: 'Synopsis',
      synopsisDesc:
        'By default, validate checks the map file and then asks the provider whether each declared secret exists. With --envfile it also compares the keys of a local env file with the map file, and their values with the remote ones. With --offline only local files are read: no provider is called and no cloud credentials are needed. It never prints a secret value.',
      optionsTitle: 'Options',
      thOption: 'Option',
      thDescription: 'Description',
      optOffline: 'Validate the map file locally without calling the provider',
      optEnvfile:
        'Compare the keys of this env file with the map file and, without --offline, each declared value with its remote value. Not read unless given',
      optFormat:
        'text (default) for human-readable output, or json for one JSON document on stdout',
      optMap: 'Map file to check (default: envilder.json)',
      optProvider: 'aws or azure. Overrides $config.provider',
      optProfile: 'AWS CLI profile. Overrides $config.profile',
      optVault: 'Azure Key Vault URL. Overrides $config.vaultUrl',
      optionsNote:
        'The options have the same names, defaults and precedence as pull and exec: flags win over $config, and an empty flag is ignored. Put them after validate; options written before it are rejected. As in push, an empty --envfile value is an error.',
      optionsRejected:
        'A --format other than text or json is rejected before any file is read or any provider is called.',
      checksTitle: 'What is checked',
      mapTitle: 'The map file (always)',
      mapDesc:
        'The map file is checked first, with the same messages pull, push and exec use. Every problem is reported, not only the first, each with the key that causes it ($config.profile, --vault-url, DB_URL...). Messages name keys and types only, never mapped values.',
      mapRules: [
        'The file parses as JSON. A parse error gives the path and, when the parser has one, the line and column, but never quotes the text around it, because it can be a secret pasted into the file.',
        'The document matches the published map file schema (map-file.v1.json): known $config fields, valid variable names and string mappings.',
        'The provider configuration is coherent after the flags are applied: aws or azure, profile only with aws, vaultUrl only with azure, and azure has a vaultUrl.',
      ],
      mapNote:
        'When the map file is invalid, validate stops there: no provider is called, with or without --offline.',
      remoteTitle: 'The remote keys (without --offline)',
      remoteDesc:
        'Every secret path declared in the map file is checked in the provider. Envilder never uses or prints a value: on AWS, String parameters can come back in the response, and they are discarded. A path that several variables map to is checked once. Each variable gets one status:',
      thStatus: 'Status',
      thMeaning: 'Meaning',
      statusExists: 'The secret exists and the identity can see it',
      statusMissing: 'The provider answered that there is no such secret',
      statusDenied:
        'The identity is not allowed to check the secret, so whether it exists is unknown. Never reported as missing',
      statusAuth:
        'The provider rejected the credentials, or none could be found',
      statusError:
        'Anything else, for example an unreachable provider or an invalid secret name',
      remoteSsoNote:
        'Expired AWS credentials and SSO sessions are reported with the same message as pull and exec. On an interactive terminal, an expired SSO session offers to run aws sso login and then retries.',
      envfileTitle: 'The env file keys (with --envfile)',
      envfileDesc:
        'Available since version 0.21. The env file is read with the parser pull and push use, so comments, export, quotes and multiline values behave the same. Its keys are compared with the variables the map file declares, by exact, case-sensitive name:',
      thFinding: 'Finding',
      thEffect: 'Effect',
      envMissing: 'A declared variable is absent from the env file. Fails',
      envDuplicated: 'A key is assigned more than once. Fails',
      envUndeclared:
        'A key is only in the env file. A warning that does not change the exit code',
      envfileNote:
        'KEY= with an empty value counts as present, and a missing env file fails with Env file not found. This check reads local files only, so it runs before any provider call and with --offline too. Values are neither compared nor printed.',
      valuesTitle: 'The env file values (with --envfile, without --offline)',
      valuesDesc:
        'For every declared variable that is in the env file and exists in the provider, the remote value is read the way pull reads it and compared with the local one. When a key repeats, the last assignment is compared, as dotenv loads it:',
      valMatches: 'The two values are identical',
      valDiffers: 'The two values are not identical. Fails',
      valUnreadable:
        "The secret exists but its value could not be read, with the provider's reason. Fails",
      valuesNote:
        'Neither value is ever printed, and each remote value is dropped right after the comparison. Variables already reported as missing are not read. Without --envfile, or with --offline, no value is read at all.',
      permTitle: 'Permissions',
      permDesc:
        'The existence check uses a provider call that pull does not, so the identity needs one more permission than a pull. --offline needs no credentials at all.',
      permAwsDesc:
        'Paths are checked with GetParameters, ten per call, with WithDecryption: false: SecureString parameters are never decrypted. This is a separate IAM action from the ssm:GetParameter pull uses, so add it to the policy, scoped to the same paths:',
      permAwsNote:
        'The existence check needs no kms:Decrypt permission. --envfile reads values as pull does, so it needs the same KMS access as pull: kms:Decrypt on the key of each SecureString parameter encrypted with a customer managed key. With kms:Decrypt, ssm:GetParameters can also read decrypted values, so scope it to the same paths as ssm:GetParameter. When a call is denied, each path in it is checked on its own, so access denied is reported only for the paths the identity cannot read.',
      permAzureDesc:
        'The secret names of the vault are listed once (metadata only) and each declared name, after the usual / to - translation, is matched against that list ignoring case. A disabled secret is reported as missing, because pull cannot read it. Listing needs:',
      permAzureItems: [
        'Azure RBAC: Microsoft.KeyVault/vaults/secrets/readMetadata/action on the vault, included in the built-in Key Vault Secrets User and Key Vault Reader roles.',
        'Access policies: the List secret permission, besides Get.',
      ],
      permAzureNote:
        'The list covers the whole vault, so an identity without it gets access denied for every key, with the reason Key Vault returns.',
      permValuesNote:
        '--envfile also reads values, so it needs the same permissions as a pull on top of these.',
      outputTitle: 'Output',
      outputOkDesc: 'Every secret exists (exit code 0):',
      outputFailDesc:
        'Some secrets are missing or cannot be checked (exit code 1; the summary goes to stderr):',
      outputOfflineDesc: 'With --offline:',
      outputEnvfileDesc: 'With --envfile=.env (exit code 1):',
      outputEnvfileNote:
        'When every declared variable is in the env file, its block ends with ✓ All 3 declared variables are in .env, and when every compared value matches, the values block ends with ✓ All 2 values match.',
      outputInvalidDesc: 'An invalid map file, on stderr:',
      jsonTitle: 'JSON output (--format json)',
      jsonDesc:
        'Available since version 0.21. With --format=json, validate prints exactly one JSON document to stdout and nothing else, whatever the outcome. Logs, the AWS identity banner, warnings, errors and the SSO login prompt go to stderr, so stdout can be piped to jq or saved as a CI artifact. Exit codes are the same as with text output. Option errors such as --format=yaml are reported on stderr before anything runs, without a document.',
      thField: 'Field',
      fieldValid: 'true exactly when the exit code is 0',
      fieldOffline: 'true with --offline',
      fieldMapFile:
        'path, valid and errors (one { key, message } per problem, the same messages as the text output). Left out when the map file could not be read',
      fieldKeys:
        'One entry per declared variable, in map file order: name, provider, path, status and, when the provider gave one, reason. status is exists, missing, access_denied, authentication_failed or provider_error. Left out when the secrets were not checked',
      fieldEnvFile:
        'Left out without --envfile. Otherwise path, valid, keys (each declared variable with status present or missing, plus value matches, differs or unreadable without --offline), duplicates ({ name, count }) and undeclared',
      fieldError:
        '{ message }, only when the run stopped before every check finished (expired credentials, a missing env file, a declined SSO login). Sections that completed before it are still filled in',
      jsonNote:
        'The document never holds a secret value, local or remote, and no field is ever null: a section that does not apply is left out. A section can gain fields in later versions; existing fields keep their meaning.',
      exitTitle: 'Exit codes',
      thCode: 'Code',
      exit0:
        'The map file is valid; without --offline, every declared secret exists; with --envfile, every declared variable is in the env file exactly once and, without --offline, matches its remote value. Keys only in the env file do not change it',
      exit1:
        'Anything else: missing or invalid map file, invalid options, a secret that is missing or cannot be checked, missing or expired credentials, or an env file that is missing, lacks a declared variable, repeats a key or holds a value that differs or cannot be compared',
      ciTitle: 'In CI',
      ciDesc:
        'Run the offline check on every pull request, including from forks, since it needs no cloud credentials. Run the existence check where the job has the same credentials as a pull, plus the permissions above:',
      ciEnvExample:
        'Since version 0.21, to check that a committed .env.example declares every variable without credentials, add --offline --envfile=.env.example to the first step.',
      ciJsonDesc:
        'Since version 0.21, to keep the result for later steps or other tools, use JSON output. The step still fails when validation fails:',
      ciNote:
        'validate exits with 1 on any failure, so it can gate a deploy step before pull or envilder exec runs.',
      sdkTitle: 'From the SDKs',
      sdkDesc:
        'The .NET, Python and Node.js SDKs (version 1.1 or later) run the same map file and key existence check from application code, with the same statuses, without the env file comparison:',
      thSdk: 'SDK',
      thCheck: 'Check, returns a result',
      thLoad: 'Fail the load when it does not pass',
      sdkNote:
        'Contract validation is different from secret validation: it checks the map file and that each secret exists before loading, while secret validation checks that the values already resolved are not empty.',
      limitsTitle: 'What validate does not do',
      limitsItems: [
        'It never prints secret values, and reads them only with --envfile, without --offline.',
        'With --offline it does not check that the secrets exist or that the credentials can read them.',
        'It does not fix the env file: it reports what to change.',
        'It does not check what the values look like (types, URLs, length).',
      ],
      relatedTitle: 'Related pages',
      relatedMap: 'Map file reference: $config fields and validation rules',
      relatedPull: 'Pull mode: write the secrets to a .env file',
      relatedExec:
        'Exec mode: run a command with the secrets in its environment',
      relatedGha: 'GitHub Action: load the secrets in a workflow with OIDC',
      guideLink:
        'Full validate guide on GitHub: every check, message and JSON field',
    },
    title: 'Envilder docs: AWS SSM and Azure Key Vault secrets',
    description:
      'Learn how to resolve environment variables from AWS SSM Parameter Store and Azure Key Vault with the Envilder CLI, GitHub Action, and runtime SDKs.',

    backToHome: '← Back to home',
    pageTitle: 'Envilder documentation for AWS SSM and Azure Key Vault',
    intro: 'Everything you need to get started with Envilder.',
    pages: {
      hub: {
        title: 'Envilder docs: AWS SSM and Key Vault secrets to .env',
        description:
          'Guides for using Envilder with AWS SSM Parameter Store, Azure Key Vault, the CLI, GitHub Action, and runtime SDKs.',
        heading:
          'Envilder docs: load AWS SSM and Azure Key Vault secrets into .env, CI and apps',
        intro:
          'Choose a guide to configure Envilder, resolve secrets, or load them at runtime.',
        breadcrumb: 'Documentation',
        navLabel: 'Documentation',
        cardTitle: 'Envilder documentation',
        cardSummary:
          'Find setup, provider, CLI, GitHub Action, and SDK guides.',
      },
      'ai-assistants': {
        title: 'Set up Envilder with an AI assistant: one message to paste',
        description:
          'Paste one message into Claude, ChatGPT, Copilot, Cursor, Gemini or an open model: it maps your secrets in envilder.json and leaves the values to you.',
        heading: 'Set up Envilder with your AI assistant',
        intro:
          'How do you get an AI assistant to take the secrets out of your project? Paste the message on this page into the one you already use, whether it is a commercial assistant or an open model on your own machine. It has to read a web page, edit files and run one command. It lists the secret names, writes envilder.json, checks it with Envilder, and gives you the commands that store the values, so you type them yourself and not in the conversation.',
        breadcrumb: 'AI assistants',
        navLabel: 'Set up with an AI',
        cardTitle: 'Set it up with your AI assistant',
        cardSummary:
          'One message to paste into any assistant, what it does, and what stays in your hands.',
      },
      'getting-started': {
        title:
          'Get started: AWS SSM or Azure Key Vault to a running app in 5 minutes',
        description:
          'Install the Envilder CLI, map secrets in envilder.json and run your app with envilder exec: values from AWS SSM or Azure Key Vault, no .env on disk.',
        heading: 'Get started in 5 minutes',
        intro:
          'How do you get a secret from AWS SSM Parameter Store or Azure Key Vault into a running app? Install the Envilder CLI, map the secret to a variable name in envilder.json, and start your app with envilder exec, which hands the value to the process without writing a .env file. The whole setup takes about five minutes once your cloud credentials work.',
        breadcrumb: 'Get started',
        navLabel: 'Get started',
        cardTitle: 'Get started with Envilder',
        cardSummary:
          'Install the CLI, map one secret and run your app with envilder exec, for AWS SSM or Azure Key Vault.',
      },
      alternatives: {
        title: 'Envilder vs Doppler, Infisical, chamber, SOPS and dotenvx',
        description:
          'Compare Envilder with Doppler, Infisical, chamber, SOPS and dotenvx: where secret values live, AWS SSM and Azure Key Vault support, and when each tool fits.',
        heading:
          'Envilder compared with Doppler, Infisical, chamber, SOPS, dotenvx, varlock and the 1Password CLI',
        intro:
          'Is there an open source alternative to Doppler or Infisical that uses AWS SSM or Azure Key Vault directly? Envilder is an MIT-licensed CLI, GitHub Action and set of SDKs that reads secrets straight from AWS SSM Parameter Store or Azure Key Vault, using a map file in Git that holds names and paths, not values. It is not a vault: Doppler and Infisical store the secrets themselves and add a dashboard, rotation and syncs, while Envilder maps and resolves the secrets already in the vault you run. This page compares it with them and with chamber, SOPS, dotenvx, varlock and the 1Password CLI, and says when not to choose Envilder.',
        breadcrumb: 'Alternatives',
        navLabel: 'Alternatives',
        cardTitle: 'Envilder and its alternatives',
        cardSummary:
          'An honest comparison with Doppler, Infisical, chamber, SOPS, dotenvx, varlock and the 1Password CLI, and when not to choose Envilder.',
      },
      'guide-ssm-to-env': {
        title: 'Load AWS SSM Parameter Store secrets into a .env file',
        description:
          'Use AWS SSM Parameter Store as your secrets vault and load it into a .env file with the Envilder CLI: IAM policy, envilder.json map, environments, exec mode and CI.',
        heading: 'Load AWS SSM Parameter Store secrets into a .env file',
        intro:
          'How do you get AWS SSM Parameter Store parameters into a local .env file without a hand-written script? List each variable and its parameter path once in envilder.json, then run envilder: it reads every parameter, decrypts SecureString values and writes a .env file that parses back to the same values.',
        breadcrumb: 'SSM to .env',
        navLabel: 'SSM to .env',
        cardTitle: 'Load SSM parameters into .env',
        cardSummary:
          'Map SSM Parameter Store paths to variables and write a .env file, or skip the file with envilder exec.',
      },
      'guide-azure-key-vault-to-env': {
        title: 'Sync Azure Key Vault secrets into a local .env file',
        description:
          'Envilder syncs Azure Key Vault secrets into a local .env file for development, or into a command with envilder exec: az login, RBAC roles, secret naming and envilder.json.',
        heading: 'Sync Azure Key Vault secrets into a local .env file',
        intro:
          'What tool can sync Azure Key Vault secrets into a local .env file for development? Envilder, an open-source CLI: list each variable and its Key Vault secret name once in envilder.json, sign in with az login and run envilder. It reads every secret and writes a .env file that parses back to the same values, or with envilder exec it starts your command with the secrets in its environment and writes no file. The secrets stay in your vault: no extra SaaS, and Azure RBAC keeps deciding who can read them.',
        breadcrumb: 'Key Vault to .env',
        navLabel: 'Key Vault to .env',
        cardTitle: 'Load Key Vault secrets into .env',
        cardSummary:
          'Map Azure Key Vault secrets to variables and write a .env file, or skip the file with envilder exec.',
      },
      'guide-github-actions-ssm': {
        title:
          'Load AWS SSM parameters as environment variables in GitHub Actions',
        description:
          'Inject AWS SSM Parameter Store parameters as environment variables in GitHub Actions with OIDC and the Envilder Action: IAM role, workflow, log masking and common errors.',
        heading:
          'Load AWS SSM parameters as environment variables in GitHub Actions',
        intro:
          'How do I inject AWS SSM parameters as environment variables in GitHub Actions? Sign the job in to AWS with GitHub OIDC, then run the Envilder Action after that step with the path of your map file: it reads each AWS SSM Parameter Store parameter listed in envilder.json, registers every value for log masking and sets them as environment variables for every later step of the job. No AWS access key is stored in GitHub, and Envilder writes no .env file in this mode.',
        breadcrumb: 'SSM in GitHub Actions',
        navLabel: 'SSM in GitHub Actions',
        cardTitle: 'Load SSM parameters in GitHub Actions',
        cardSummary:
          'Sign in to AWS with OIDC and export SSM parameters as environment variables to the steps of a workflow job.',
      },
      'guide-dotnet-parameter-store': {
        title: 'Load AWS SSM Parameter Store values into .NET configuration',
        description:
          'Load AWS SSM Parameter Store values into .NET IConfiguration with AddSystemsManager or the Envilder SDK: setup, IAM policy, key mapping, reload and when to choose which.',
        heading: 'Load AWS SSM Parameter Store values into .NET configuration',
        intro:
          'How do I load AWS SSM Parameter Store values into .NET configuration (IConfiguration)? Call AddSystemsManager("/my-app/dev/") from the Amazon.Extensions.Configuration.SystemsManager package to load every parameter under a path prefix, or list each variable and its parameter name in envilder.json and call AddEnvilder from the Envilder NuGet package. Both put the values in IConfiguration, so you read them as config["Database:Password"]. This guide shows both and when to pick each.',
        breadcrumb: '.NET and Parameter Store',
        navLabel: '.NET and Parameter Store',
        cardTitle: 'Load SSM parameters into .NET configuration',
        cardSummary:
          'Compare the AWS provider (AddSystemsManager) with the Envilder .NET SDK for loading Parameter Store values into IConfiguration.',
      },
      'guide-localstack-integration-tests': {
        title: 'Run integration tests against LocalStack without a .env file',
        description:
          'Load AWS SSM parameters in integration tests without a .env file: start LocalStack, seed parameters with Envilder, and run npm test, dotnet test or pytest through envilder exec, in CI too.',
        heading: 'Run integration tests against LocalStack without a .env file',
        intro:
          'How can I load secrets from AWS Parameter Store in integration tests without a .env file? Run the test command through envilder exec against LocalStack. Start LocalStack, seed the parameters with envilder --push, point the AWS SDK at it with AWS_ENDPOINT_URL and dummy credentials, then run envilder exec -- followed by npm test, dotnet test or pytest. Envilder reads every parameter listed in a map file from the Parameter Store emulated by LocalStack and starts your tests with them as environment variables. It writes no .env file, and if a parameter is missing it exits with 125 without running a single test.',
        breadcrumb: 'LocalStack integration tests',
        navLabel: 'LocalStack integration tests',
        cardTitle: 'Test against LocalStack without a .env',
        cardSummary:
          'Seed SSM parameters in LocalStack and run your integration tests through envilder exec, locally and in GitHub Actions.',
      },
      'aws-ssm': {
        title: 'Use Envilder with AWS SSM Parameter Store',
        description:
          'AWS SSM Parameter Store can act as your secrets vault, and Envilder loads from it. Configure AWS credentials and IAM permissions for the CLI, Action and SDKs.',
        heading: 'AWS SSM',
        intro:
          'Configure credentials, IAM permissions, and a test parameter for AWS SSM Parameter Store.',
        breadcrumb: 'AWS SSM',
        navLabel: 'AWS SSM',
        cardTitle: 'AWS SSM setup',
        cardSummary:
          'Configure AWS credentials and the permissions Envilder needs.',
      },
      'azure-key-vault': {
        title: 'Azure Key Vault provider: credentials, RBAC and vault access',
        description:
          'Configure Envilder for Azure Key Vault: Azure default credentials, the vault URL, the minimum RBAC role or access policy, and how to verify access.',
        heading: 'Azure Key Vault',
        intro:
          'Configure Azure authentication, vault access, and a test secret for Azure Key Vault.',
        breadcrumb: 'Azure Key Vault',
        navLabel: 'Azure Key Vault',
        cardTitle: 'Azure Key Vault setup',
        cardSummary:
          'Configure Azure authentication and Key Vault permissions.',
      },
      'custom-provider': {
        title:
          'Custom secret provider: plug any secret store or a test fake into the Envilder SDKs',
        description:
          'Use withSecretProvider in the Envilder .NET, Python and Node.js SDKs to resolve a map file from your own secret store or an in-memory fake, with map file and contract validation.',
        heading: 'Custom secret provider',
        intro:
          'How do you use Envilder with a secret store it does not support, or test your startup code without a cloud account? In the SDKs, pass your own provider to the fluent builder. The map file, contract validation and injection work exactly as with AWS SSM or Azure Key Vault.',
        breadcrumb: 'Custom provider',
        navLabel: 'Custom provider',
        cardTitle: 'Custom provider (SDKs)',
        cardSummary:
          'Plug your own secret store or an in-memory fake into the SDKs.',
      },
      'map-file': {
        title:
          'envilder.json reference: map environment variables to cloud secrets',
        description:
          'Reference for envilder.json: $config, providers, profiles, vault URL, flag precedence, variable name validation rules and a multi-environment example.',
        heading: 'Map file reference',
        intro:
          'What can envilder.json contain, and how does Envilder read it? It is one JSON object that maps environment variable names to secret identifiers, with an optional $config block for the provider, profile and vault URL. CLI flags override $config field by field, and an invalid name or provider stops the run before any secret is read.',
        breadcrumb: 'Map file',
        navLabel: 'Map file',
        cardTitle: 'Map file reference',
        cardSummary:
          'Every map file field, provider rules, flag precedence and name validation.',
      },
      'cli-pull': {
        title:
          'Pull mode: write AWS SSM or Azure Key Vault secrets to a .env file',
        description:
          'Pull mode reference: flags and defaults, $config precedence, expected output, how missing secrets and an existing .env are handled, common errors.',
        heading: 'Pull mode reference',
        intro:
          'What does envilder do when you run it without --push or exec? It reads envilder.json, fetches every mapped secret from AWS SSM Parameter Store or Azure Key Vault and writes the values to .env. An existing file is updated in place, keys the map file does not declare stay as they are, and a secret that does not exist is skipped with a warning.',
        breadcrumb: 'CLI pull',
        navLabel: 'CLI pull',
        cardTitle: 'CLI pull command',
        cardSummary:
          'Generate a .env file from secrets defined in your map file.',
      },
      'cli-push': {
        title:
          'Push mode: upload .env values or one secret to AWS SSM or Key Vault',
        description:
          'Push mode reference: upload a .env file or one secret with --key, how envilder.json is updated, SecureString and Key Vault naming, common errors.',
        heading: 'Push mode reference',
        intro:
          'How do you store secrets in AWS SSM Parameter Store or Azure Key Vault with Envilder? envilder --push uploads the .env value of every variable your map file declares, and --key and --secret-path upload one secret without a .env file: Envilder asks for the value without showing it. A single-secret push also records the mapping in envilder.json, so envilder and envilder exec can read it right away.',
        breadcrumb: 'CLI push',
        navLabel: 'CLI push',
        cardTitle: 'CLI push command',
        cardSummary:
          'Upload a mapped .env file or one secret to your provider.',
      },
      'cli-exec': {
        title:
          'envilder exec: run a command with AWS SSM or Azure Key Vault secrets',
        description:
          'envilder exec reference: the -- separator, rejected options, exit code 125, environment and Windows rules, SSO recovery, signals and CI usage.',
        heading: 'envilder exec reference',
        intro:
          "How do you run a command with secrets from AWS SSM or Azure Key Vault without writing a .env file? envilder exec resolves every secret in your map file and starts the command with those values added to its environment. If any secret cannot be resolved the command never starts and Envilder exits with 125; otherwise it exits with the command's own code.",
        breadcrumb: 'CLI exec',
        navLabel: 'CLI exec',
        cardTitle: 'CLI exec command',
        cardSummary:
          'Start a command with mapped secrets in memory, with no .env file.',
      },
      'cli-validate': {
        title:
          'envilder validate: check a map file and its AWS SSM or Azure Key Vault secrets',
        description:
          'envilder validate reference: map file checks, --offline, remote key statuses, --envfile, JSON output, exit codes and the IAM and Key Vault permissions it needs.',
        heading: 'envilder validate reference',
        intro:
          'How do you know a map file will work before a pull, a deploy or envilder exec runs? envilder validate checks that the map file is valid and that every declared secret exists in AWS SSM or Azure Key Vault, and can compare a local .env file with it. It never prints a secret value, and it exits with 1 when anything fails, so it fits as a CI step.',
        breadcrumb: 'CLI validate',
        navLabel: 'CLI validate',
        cardTitle: 'CLI validate command',
        cardSummary:
          'Check the map file and that every secret exists, without printing values.',
      },
      'github-action': {
        title: 'Load AWS SSM and Azure Key Vault secrets in GitHub Actions',
        description:
          'Load AWS SSM Parameter Store or Azure Key Vault secrets into GitHub Actions jobs with OIDC, without a .env file: minimal IAM and RBAC permissions, full workflows and credential errors.',
        heading: 'Load AWS SSM and Azure Key Vault secrets in GitHub Actions',
        intro:
          'How do you use secrets from AWS SSM Parameter Store or Azure Key Vault in a GitHub Actions job without copying them into GitHub Secrets? Sign the job in with OIDC, then let the Envilder Action read your versioned envilder.json and export the secrets to the steps that follow.',
        breadcrumb: 'GitHub Action',
        navLabel: 'GitHub Action',
        cardTitle: 'GitHub Action guide',
        cardSummary:
          'Configure the action for AWS, Azure, and multiple environments.',
      },
      'sdk-dotnet': {
        title:
          'Load AWS SSM and Azure Key Vault secrets into .NET IConfiguration',
        description:
          'Envilder .NET SDK: load AWS SSM or Azure Key Vault secrets into ASP.NET Core IConfiguration or DI, with minimal IAM and RBAC, appsettings precedence and fixes.',
        heading: '.NET SDK',
        intro: 'Load secrets directly into a .NET application at startup.',
        breadcrumb: '.NET SDK',
        navLabel: '.NET SDK',
        cardTitle: '.NET SDK guide',
        cardSummary: 'Install and use the .NET runtime SDK.',
      },
      'sdk-python': {
        title: 'Load AWS SSM and Azure Key Vault secrets in Python at startup',
        description:
          'Envilder Python SDK: resolve secrets from AWS SSM Parameter Store or Azure Key Vault into os.environ or a dict, with no .env file on disk.',
        heading: 'Python SDK',
        intro: 'Load secrets directly into a Python application at startup.',
        breadcrumb: 'Python SDK',
        navLabel: 'Python SDK',
        cardTitle: 'Python SDK guide',
        cardSummary: 'Install and use the Python runtime SDK.',
      },
      'sdk-nodejs': {
        title: 'Load AWS SSM and Azure Key Vault secrets in Node.js at startup',
        description:
          'Envilder Node.js SDK: resolve secrets from AWS SSM or Azure Key Vault into process.env or a Map from one JSON mapping.',
        heading: 'Node.js SDK',
        intro: 'Load secrets directly into a Node.js application at startup.',
        breadcrumb: 'Node.js SDK',
        navLabel: 'Node.js SDK',
        cardTitle: 'Node.js SDK guide',
        cardSummary: 'Install and use the Node.js runtime SDK.',
      },
      'guide-ai-coding-agents-env': {
        title: 'Keep AI coding agents from reading your .env file | Envilder',
        description:
          'A .env file is readable by any AI coding agent in your repository. Run your app with envilder exec so secrets exist only in the child process, and add deny rules in each agent.',
        heading: 'How to keep AI coding agents from reading your .env',
        intro:
          'How do I keep an AI coding agent from reading my secrets? Do not keep them in a .env file: run your app with envilder exec -- <command>, so Envilder reads the values from AWS SSM Parameter Store or Azure Key Vault and passes them only to the environment of the process it starts. Then add a deny rule for .env files in each agent you use. This reduces accidental exposure; it is not a sandbox, because an agent with shell access and your cloud credentials can still fetch the secrets itself.',
        breadcrumb: 'AI coding agents and .env',
        navLabel: 'AI coding agents and .env',
        cardTitle: 'Keep AI coding agents away from .env',
        cardSummary:
          'Run apps with envilder exec so no secrets file sits on disk, and add deny rules for Claude Code, Gemini CLI and GitHub Copilot.',
      },
      security: {
        title:
          'Envilder security: how secrets are handled, permissions and reporting',
        description:
          'How Envilder handles secrets: no Envilder server, values go from AWS SSM or Azure Key Vault to your process, what pull writes to disk, minimal permissions and how to report a vulnerability.',
        heading: 'Security',
        intro:
          'How does Envilder handle my secrets? Envilder runs on your machine or CI runner and has no server of its own: values travel from AWS SSM Parameter Store or Azure Key Vault through the official provider SDK to your process, or to a .env file if you use pull. This page covers what is written to disk, which permissions Envilder needs, what it does not protect against, and how to report a vulnerability privately.',
        breadcrumb: 'Security',
        navLabel: 'Security',
        cardTitle: 'Security model',
        cardSummary:
          'Where secret values travel, what is written to disk, minimal IAM and Key Vault permissions, and how to report a vulnerability.',
      },
      'troubleshoot-sso-session-expired': {
        title: 'SsoSessionExpired: fix an expired AWS SSO session in Envilder',
        description:
          'Envilder stops with SsoSessionExpired when the AWS SSO session of your profile has expired. Run aws sso login with that profile and re-run the command. Exact messages, causes and CI notes.',
        heading: 'SsoSessionExpired: AWS SSO session expired',
        intro:
          'Envilder stops with SsoSessionExpired when the AWS SSO session of the profile it uses has expired or cannot be loaded, so it cannot call AWS SSM Parameter Store. Run aws sso login --profile <name> with that same profile and re-run the Envilder command; in an interactive terminal Envilder offers to run the login for you.',
        breadcrumb: 'SsoSessionExpired',
        navLabel: 'SsoSessionExpired',
        cardTitle: 'Fix SsoSessionExpired',
        cardSummary:
          'The AWS SSO session of your profile expired. Log in again with aws sso login and re-run Envilder.',
      },
      'troubleshoot-parameter-not-found': {
        title: 'ParameterNotFound: fix a missing AWS SSM parameter in Envilder',
        description:
          'Envilder reports secret not found when AWS SSM returns ParameterNotFound. Check the path, region and account, then fix the map file or create the parameter with envilder --push.',
        heading: 'ParameterNotFound: the SSM parameter does not exist',
        intro:
          'ParameterNotFound is the error AWS SSM Parameter Store returns when no parameter has the name in your Envilder map file, in the account and region Envilder is calling; Envilder shows it as secret not found. Check the name, region and account in the Envilder output, then fix the map file entry or create the parameter with envilder --push.',
        breadcrumb: 'ParameterNotFound',
        navLabel: 'ParameterNotFound',
        cardTitle: 'Fix ParameterNotFound',
        cardSummary:
          'The path in the map file does not exist in that region or account. Find the mismatch and fix it.',
      },
      'troubleshoot-ssm-access-denied': {
        title:
          'AccessDeniedException on ssm:GetParameter: fix IAM for Envilder',
        description:
          'Envilder fails with not authorized to perform: ssm:GetParameter when the IAM identity has no policy for the parameter. Minimal IAM policy, KMS notes and Azure Key Vault roles.',
        heading:
          'AccessDeniedException: not authorized to perform ssm:GetParameter',
        intro:
          'AccessDeniedException means AWS refused the ssm:GetParameter call Envilder made, because the IAM identity it runs as has no policy that allows it on that parameter. Attach a policy that allows ssm:GetParameter on the paths in your map file, plus kms:Decrypt if a SecureString uses a customer-managed KMS key, and re-run Envilder.',
        breadcrumb: 'AccessDeniedException',
        navLabel: 'AccessDeniedException',
        cardTitle: 'Fix AccessDeniedException',
        cardSummary:
          'The identity cannot read the parameter. Grant ssm:GetParameter on the right ARN, and kms:Decrypt when needed.',
      },
    },
    breadcrumbLabel: 'Breadcrumb',
    breadcrumbHome: 'Home',
    breadcrumbDocs: 'Documentation',
    navigationLabel: 'Documentation navigation',
    mobileNavigation: 'Choose a documentation page',
    anchorLabel: 'Link to this section',
    navGettingStarted: 'Getting started',
    navTroubleshooting: 'Troubleshooting',
    troubleshooting: {
      messageTitle: 'The error message',
      causesTitle: 'Causes',
      fixTitle: 'Fix',
      verifyTitle: 'Check the fix',
      thSdk: 'SDK',
      thMessage: 'Message',
      relatedTitle: 'Related docs',
      sso: {
        messageDesc:
          'The CLI prints this block on stderr when the AWS SDK cannot load or refresh the SSO token of the profile in use. Here the profile is dev:',
        messageNoProfile:
          'Without a named profile the second line reads Your AWS SSO session ran out of lives. and the suggested command is aws sso login. envilder (pull) exits with 1 and envilder exec exits with 125 without starting your command.',
        sdkDesc:
          'The runtime SDKs raise a typed error with the same meaning, so you can catch it and show the login command:',
        causes: [
          'The SSO session ended. Its length is set in IAM Identity Center, so it expires on a schedule you do not control from Envilder.',
          'You never ran aws sso login for this profile on this machine, or the cached token in ~/.aws/sso/cache was deleted.',
          'Envilder uses a different profile from the one you logged in with. The profile comes from --profile, then "profile" in the $config of the map file, then the default AWS credential chain (which reads AWS_PROFILE).',
          'The SDK error behind it: TokenProviderError in the CLI and the Node.js SDK; TokenRetrievalError, UnauthorizedSSOTokenError or SSOTokenLoadError in the Python SDK; UnauthorizedClientException or InvalidGrantException in the .NET SDK.',
        ],
        fixLoginDesc:
          'Log in again with the same profile Envilder uses, then re-run the same Envilder command:',
        fixPromptDesc:
          'Envilder asks before giving up when it can talk to you: pull mode (envilder --map) needs stdin and stdout to be a terminal, envilder exec needs stdin and stderr (so it still asks when stdout is redirected). Answer y and it runs aws sso login for you, then retries once:',
        fixPromptNotes: [
          'If you answer no, it prints Skipped. Run the command above when ready, then re-run envilder. and exits with 1.',
          'If the AWS CLI is not installed, it prints The AWS CLI was not found on your PATH. Install it, then run the command above.',
          'If the login fails or is cancelled, it prints Login did not complete. Try again, then re-run envilder.',
          'In CI, or when those streams are not a terminal, there is no prompt: Envilder prints the block above and exits.',
        ],
        profileFlagComment: 'Pass the profile for one run',
        profileMapComment: 'Or keep it in the map file',
        fixProfileDesc:
          'If you logged in and the error persists, Envilder is probably reading another profile. Pass it explicitly, or set it once in the map file:',
        verifyDesc:
          'Check that the profile has a valid session before running Envilder. This command prints the account and role; with an expired session it fails the same way:',
        ciTitle: 'In CI: do not use SSO',
        ciDesc:
          'SSO is an interactive login for people. A pipeline cannot answer the browser prompt, so the error comes back every time the token expires. In GitHub Actions, assume an IAM role through OIDC instead, so each run gets short-lived credentials without a stored key.',
        ciLink: 'Load SSM secrets in GitHub Actions with OIDC',
        expiredTitle: 'A similar error: AWS credentials expired',
        expiredDesc:
          'With temporary credentials that are not SSO (for example keys from an assumed role exported to the environment), the block reads GAME OVER followed by AWS credentials expired and Your security token ran out of time. The fix is to refresh those credentials; for an SSO profile, aws sso login.',
        relatedStart: 'Getting started: AWS credentials and the first run',
        relatedAws: 'AWS SSM provider: profiles, region and IAM',
        relatedPull: 'envilder (pull) reference: errors and exit codes',
        relatedExec: 'envilder exec reference: exit code 125',
      },
      notFound: {
        messagePullDesc:
          'envilder (pull) does not stop on a missing parameter. It prints a warning for that variable, writes the others and keeps the value the .env file already had for it:',
        messagePullNote:
          'The path is masked: only its last 3 characters are shown. A parameter that exists but is empty is reported as no value found instead, and is skipped the same way.',
        messageExecDesc:
          'envilder exec fails closed: it does not start your command with an incomplete set of secrets, and exits with 125:',
        messageValidateDesc:
          'envilder validate lists the variable as missing, with the full path:',
        messageCliDesc:
          'The AWS CLI shows the error with its AWS name, which is useful to reproduce it outside Envilder:',
        causes: [
          'A typo in the path, or a missing leading slash. Parameter names are case sensitive: /my-app/dev/Stripe-Key and /my-app/dev/stripe-key are different parameters.',
          'The parameter exists in another region. Envilder takes the region from AWS_REGION, then AWS_DEFAULT_REGION, then the profile, and falls back to us-east-1. The region in use is printed on the AWS identity line.',
          'The parameter exists in another account: the profile or the credentials point to a different account from the one you created it in. The account is on the same line.',
          'The parameter was never created, or it was deleted.',
        ],
        fixCompareDesc:
          'Read the account and region from the first line Envilder prints, then ask SSM for the same name with the same profile and region:',
        verifySameRegionComment: 'If you created the parameter in eu-west-1',
        verifyOtherRegionComment: 'If you moved the run to us-east-1',
        findRegionComment: 'Look for the same name in another region',
        fixRegionDesc:
          'If the parameter shows up in another region, set the region for the run (or in the profile) and run Envilder again:',
        fixCreateDesc:
          'If the parameter does not exist, create it with Envilder. It asks for the value, writes the parameter and records the entry in the map file, so the next run resolves it:',
        fixCreateNote:
          'Envilder asks for the value on the terminal without showing it (CLI 0.23 or later). A value passed with --value is a command-line argument instead: it stays in your shell history, and it is visible in the process list while the command runs. Use --value for test values. For real secrets, type the value when Envilder asks, push from a .env file with envilder --push and delete the file afterwards, or create the parameter in the AWS console.',
        fixMapDesc:
          'If the path in the map file is wrong, fix the entry. The key is the variable name and the value is the full SSM path:',
        verifyDesc:
          'Check every entry of the map file in one call. Envilder exits with 1 if anything is missing:',
        azureTitle: 'Azure Key Vault',
        azureDesc:
          'With --provider=azure, a secret that does not exist in the vault (HTTP 404) is reported with the same not found messages. Check the secret name and the vault URL in $config.vaultUrl or --vault-url.',
        relatedPull:
          'envilder (pull) reference: missing secrets and merge rules',
        relatedPush: 'envilder --push: create or update a parameter',
        relatedMap: 'Map file reference: paths and $config',
        relatedValidate: 'envilder validate: check the map before you run',
      },
      denied: {
        messageDesc:
          'Envilder prints the message AWS returns under WHY?. The identity is allowed to sign in, but no policy lets it read that parameter:',
        messageCliDesc:
          'The AWS SDK raises this as an AccessDeniedException. The AWS CLI shows that name, so you can reproduce the error with the same profile:',
        messageBehaviour: [
          'envilder (pull) stops before writing anything: the .env file is left untouched, and the exit code is 1.',
          'envilder exec does not start your command and exits with 125.',
          'The ARN in the message tells you the account, the region and the exact parameter that was refused.',
        ],
        causes: [
          'The policy of the role or user does not allow ssm:GetParameter at all. Envilder reads each name with GetParameter, so ssm:GetParametersByPath alone is not enough.',
          'The Resource in the policy does not match: another path prefix, another region or another account in the ARN.',
          'An explicit Deny wins over any Allow: check permission boundaries, session policies and service control policies. The message then says with an explicit deny instead of because no identity-based policy allows the ssm:GetParameter action.',
          'The parameter is a SecureString encrypted with a customer-managed KMS key, and the identity or the key policy does not allow kms:Decrypt. The message then names kms:Decrypt instead of ssm:GetParameter.',
        ],
        fixPolicyDesc:
          'Allow ssm:GetParameter on the paths your map file uses, and nothing else. Use the account, region and path prefix from the ARN in the message:',
        fixPolicyNote:
          'The trailing * covers every parameter under /my-app/dev/. Parameters encrypted with the default aws/ssm key need nothing more.',
        fixKmsDesc:
          'If a parameter uses a customer-managed KMS key, also allow kms:Decrypt on that key, and make sure the key policy lets this identity use it:',
        fixAttachDesc:
          'Attach the policy to the role or user Envilder runs as. For example, as an inline policy on a role:',
        fixValidateDesc:
          'envilder validate reads the names with GetParameters, so to run it also allow ssm:GetParameters on the same ARN. envilder --push needs ssm:PutParameter.',
        verifyDesc:
          'IAM changes are eventually consistent and can take a moment to apply. Then run the same AWS CLI call; when it prints the parameter, run Envilder again:',
        azureTitle: 'Azure Key Vault',
        azureDesc:
          'On Azure, Envilder passes the message of the Azure SDK through as it is, so the text depends on the vault. The identity needs permission to get secrets. With Azure RBAC, assign the Key Vault Secrets User role on the vault:',
        azureRbacDesc:
          'Check which model the vault uses with az keyvault show (true means RBAC):',
        azurePolicyDesc:
          'With the older access policies, grant get on secrets to the identity:',
        relatedAws: 'AWS SSM provider: credentials, region and IAM policy',
        relatedGha: 'GitHub Actions with OIDC: a read-only role for CI',
        relatedPull: 'envilder (pull) reference: errors and exit codes',
        relatedSecurity: 'Security: minimal permissions',
      },
    },
    securityPage: {
      modelTitle: 'No Envilder server',
      modelItems: [
        'Envilder is a CLI, a GitHub Action and runtime SDKs for .NET, Python and Node.js. There is no Envilder service, account or API in between.',
        'Secret values are read from AWS SSM Parameter Store or Azure Key Vault with the official AWS and Azure SDKs, over their TLS connections, using credentials that already exist on the machine.',
        'The CLI makes no other network calls: no telemetry, no update check, no analytics.',
        'The map file (envilder.json) holds variable names and parameter paths, never values, so it can be committed.',
      ],
      flowTitle: 'Where the values go',
      flowDesc:
        'Each mode decides where the resolved values end up. Choose the one that leaves the fewest copies:',
      flowExec:
        'envilder exec -- <command>: values are passed to the environment of the process Envilder starts, and nowhere else. Exec never reads or writes a .env file; --envfile is rejected. The command starts without a shell, and the values disappear when the process ends.',
      flowPull:
        'envilder (pull): values are written as plain text to a .env file, merged with the lines the file already had.',
      flowGha:
        'GitHub Action: each value is masked in the log with ::add-mask::. In the default job environment mode the values are appended to the GITHUB_ENV file of the runner, in its temporary directory, and reach the later steps of the job; the runner discards that file when the job ends. With env-file, the action writes a .env file at the path you choose, which stays on the runner like any other file (under runner.temp, the runner empties it at the end of the job).',
      flowSdk:
        'SDKs: values are loaded in memory by your application, and optionally injected into its environment variables.',
      diskTitle: 'What envilder (pull) writes to disk',
      diskDesc:
        'Pull writes secret values to a .env file on your machine, and that file outlives the command. (The GitHub Action also writes files, but on the runner, as described above.) That has consequences:',
      diskItems: [
        'The .env file is plain text, created with the default permissions of your user. Envilder does not encrypt it.',
        'Any process running as your user can read it: editors, build tools, extensions and AI coding agents.',
        'The file stays after the command ends. Envilder never removes a line, so old values stay until you delete them.',
        'Backups, sync folders and a commit made by mistake keep copies you cannot recall.',
      ],
      diskGitignoreDesc:
        'If you use pull, keep the file out of git and delete it when you are done. The pattern .env does not match .env.prod, so list each file:',
      logsTitle: 'What Envilder prints',
      logsItems: [
        'Values are never printed. Masked values show only their last 3 characters when longer than 10, and nothing otherwise.',
        'Parameter paths are masked in warnings too, except for envilder validate, which shows them to help you fix the map.',
        'Variable names are allowlisted to letters, digits, underscore, dot, slash and hyphen, so a map file cannot inject extra lines into the .env file.',
      ],
      permsTitle: 'Minimal permissions',
      permsAwsDesc:
        'Envilder reads one name at a time with GetParameter. A read-only identity needs ssm:GetParameter on the paths it uses, nothing more:',
      permsKmsNote:
        'Add kms:Decrypt on the key only for SecureString parameters encrypted with a customer-managed KMS key. envilder validate also needs ssm:GetParameters.',
      permsAzureDesc:
        'On Azure Key Vault, the identity needs the get permission on secrets: the Key Vault Secrets User role with Azure RBAC, or an access policy with get.',
      permsPushNote:
        'Only envilder --push writes: ssm:PutParameter on AWS, or set on Azure. Keep it on a separate identity from the one apps and CI use to read.',
      limitsTitle: 'What Envilder does not protect against',
      limitsDesc:
        'Envilder controls how secrets reach your process. It does not control what happens around it:',
      limitsItems: [
        'The child process: once a value is in its environment, the command can log it, write it or send it anywhere.',
        'Other processes running as the same user, which can read the environment of a process on some systems, and the .env file on all of them.',
        'A malicious map file: it decides which paths are read and which variable names receive them. Review changes to it like code.',
        'A compromised machine, CI runner or cloud account. Whoever holds the credentials can read the secrets without Envilder.',
      ],
      reportTitle: 'Report a vulnerability',
      reportDesc:
        'Do not open a public issue for a security problem. Report it privately:',
      reportAdvisory: 'Open a private security advisory on GitHub (preferred)',
      reportEmail:
        'Or email mac.albert@gmail.com with the subject [SECURITY] Envilder - followed by a short description.',
      reportItems: [
        'A description of the problem and its impact.',
        'Steps to reproduce it, and a proof of concept if you have one.',
        'The affected version, and a suggested fix if you have one.',
      ],
      reportNote:
        'Envilder is maintained by one person. Reports are acknowledged within 14 days, and only the latest version receives security fixes.',
      reportPolicyLink: 'Full security policy (SECURITY.md)',
      relatedTitle: 'Related docs',
      relatedExec: 'envilder exec: run a command without a .env file',
      relatedPull: 'envilder (pull): what the .env file contains',
      relatedAws: 'AWS SSM provider: IAM policy',
      relatedAzure: 'Azure Key Vault provider: RBAC and access policies',
      relatedAgents: 'Keep AI coding agents from reading your .env',
      relatedAssurance: 'Security assurance case',
    },
    plainText: 'Plain text for AI',
    aiSetup: {
      messageTitle: '1. Paste this message',
      messageDesc: 'Open your project in the assistant and send it this:',
      messageNote:
        'The assistant cannot open web pages? Open envilder.com/llms.txt yourself and paste its content before the message.',
      stepsTitle: '2. What happens next',
      thStep: 'Step',
      thWho: 'Who',
      thCommand: 'Command or file',
      steps: [
        {
          step: 'List the names of the secrets the code uses',
          who: 'The AI',
          command: 'Your code',
        },
        {
          step: 'Write each name and its path',
          who: 'The AI',
          command: 'envilder.json',
        },
        {
          step: 'Check the file, without credentials',
          who: 'The AI',
          command: 'npx envilder validate --offline',
        },
        {
          step: 'Store each missing secret. Envilder asks for the value and does not show it',
          who: 'You',
          command:
            'npx envilder --push --key=STRIPE_API_KEY --secret-path=/my-app/dev/stripe-api-key',
        },
        {
          step: 'Check that every secret exists, without printing values',
          who: 'You',
          command: 'npx envilder validate',
        },
        {
          step: 'Start the app. The AI also updates your scripts and README to do it this way',
          who: 'You or the AI',
          command: 'npx envilder exec -- npm start',
        },
      ],
      stepsPath:
        'In the push command, --secret-path must be exactly the value that envilder.json has for that key. The example is for AWS. For a secret in Azure Key Vault:',
      stepsNote:
        'You need Node.js 22.12 or later and AWS or Azure credentials that work on your computer.',
      stepsLinks: 'Credentials not ready yet?',
      stepsAws: 'Set up AWS',
      stepsAzure: 'Set up Azure',
      tasksTitle: 'Which command for which task',
      thTask: 'What you want to do',
      tasks: [
        {
          task: 'Add a new key, for example for Stripe or OpenAI',
          command:
            'npx envilder --push --key=STRIPE_API_KEY --secret-path=/my-app/dev/stripe-api-key',
        },
        {
          task: 'Let a new teammate start the app, once they can read the secrets in AWS or Azure',
          command: 'npx envilder exec -- npm start',
        },
        {
          task: 'Start the app without a .env file',
          command: 'npx envilder exec -- npm start',
        },
        {
          task: 'Move the values of an existing .env to AWS or Azure',
          command: 'npx envilder --push --envfile=.env --map=envilder.json',
        },
        {
          task: 'Write a .env file for a tool that needs one',
          command: 'npx envilder',
        },
        {
          task: 'Check that no secret is missing',
          command: 'npx envilder validate',
        },
      ],
      tasksActions:
        'In GitHub Actions, add this step after the one that signs in to AWS or Azure:',
      noteTitle: '3. Leave a note for the next conversation',
      noteDesc:
        'An assistant starts each conversation from zero. Put these lines in AGENTS.md, a file that many assistants read on their own. If yours reads another one, such as CLAUDE.md or .github/copilot-instructions.md, put them there.',
      note: '## Secrets\n\nThis project gets its secrets from AWS SSM Parameter Store or Azure Key Vault with Envilder.\n\n- `envilder.json` lists each variable and its path. It never holds a value.\n- Start the app: `npx envilder exec -- npm start`\n- To add a secret: add its name and path to `envilder.json`, run\n  `npx envilder validate --offline`, and ask a person to run\n  `npx envilder --push --key=<NAME> --secret-path=<path>`.\n- Do not read `.env` files and do not print secret values.\n- Documentation: https://envilder.com/llms.txt',
      fitTitle: 'When it fits, and when it does not',
      fitDesc:
        'It fits when you have an AWS or Azure account and want the app, your teammates and GitHub Actions to take the secrets from it. Ask the assistant for something else when:',
      fitItems: [
        'You have no AWS or Azure account.',
        'Your values are in AWS Secrets Manager, Google Cloud Secret Manager or HashiCorp Vault. Envilder does not read them.',
        'You need a web dashboard, secret rotation or approvals.',
        'You need to sync secrets into Kubernetes Secret objects.',
      ],
      fitLink: 'Compare Envilder with other tools',
      limitsTitle: 'What it does not protect you from',
      limitsDesc:
        'With envilder exec there is no file with the values in your project, but the app receives them. An assistant that runs the app, or any command under envilder exec, could print them. Give it access only to development secrets.',
      limitsLink: 'Keep your keys away from the AI, tool by tool',
      readTitle: 'Where an AI can read about Envilder',
      readDesc: 'All of it is public text, with no account and no JavaScript:',
      readIndex: 'summary, set-up steps and the list of pages',
      readFull: 'the whole documentation in one file',
      readPage:
        'any page of this documentation as text: change the final slash of its address to .txt',
      readContext: 'for assistants connected to Context7',
      skillDesc:
        'If your assistant supports skills, this command adds the detailed instructions to your project:',
    },
    guideAiCodingAgents: {
      problemTitle: 'Why a .env file is exposed',
      problemDesc:
        'An AI coding agent works inside your repository with your user permissions. A .env file there is just another file:',
      problemItems: [
        'Agents read files to build context. A .env file in the working tree can end up in a prompt, a summary or a log without anyone asking for it.',
        'Agents run shell commands such as cat, grep or a test script, and any of them can print the file.',
        'Ignoring the file in git keeps it out of commits, not out of reach of tools that read the disk.',
      ],
      prereqTitle: 'Prerequisites',
      prereqItems: [
        'Envilder installed: npm install -g envilder.',
        'Your secrets stored in AWS SSM Parameter Store or Azure Key Vault, and credentials that can read them (see Getting started).',
        'A map file, envilder.json, listing the variables your app needs.',
      ],
      exampleTitle: 'Run your app without a .env file',
      exampleMapDesc:
        'The map file holds names and paths, not values, so it is safe for an agent to read and to commit:',
      exampleMapNote:
        'For Azure Key Vault, set "provider": "azure" and "vaultUrl" in $config, and use secret names as values.',
      exampleRunDesc:
        'Start the app through envilder exec. Everything after -- is your usual command:',
      exampleOutputDesc:
        'Envilder resolves every secret, prints one line on stderr and starts the command with the values in its environment:',
      exampleCheckDesc:
        'To check which variables arrive without printing their values:',
      checkIsSet: 'is set',
      checkIsMissing: 'is missing',
      exampleCheckNote:
        'If a secret cannot be read, exec does not start the command and exits with 125, so the app never runs with half of its configuration.',
      exampleRemoveDesc:
        'Once the app starts this way, delete the old file. Envilder does not delete it for you:',
      denyTitle: 'Add a deny rule in each agent',
      denyDesc:
        'Even with exec, an old .env file or one created by another tool can stay in the repository. Tell each agent not to read it. These are the documented settings of each tool:',
      claudeTitle: 'Claude Code',
      claudeDesc:
        'Add deny rules to .claude/settings.json in the repository. Paths starting with ./ are relative to the directory where Claude Code runs:',
      claudeNote:
        'Claude Code enforces these rules for its file tools and for common shell commands that read files, such as cat or head. Its documentation warns that other commands, such as a script, can still read the file. .claudeignore has no effect.',
      geminiTitle: 'Gemini CLI',
      geminiDesc:
        'Create a .geminiignore file at the root of the project. It uses the same syntax as .gitignore, and tools that support it skip the files it lists. Restart the session after changing it:',
      copilotTitle: 'GitHub Copilot',
      copilotDesc:
        'Content exclusion is configured in the repository or organization settings on GitHub, not in a file of the repository. In the organization settings, this excludes .env files in every repository:',
      copilotNote:
        'GitHub notes that agents might not detect indirect file access, that exclusion is not a substitute for operating system permissions, and that a change can take up to 30 minutes to apply.',
      otherAgentsNote:
        'For other agents, check their documentation for an ignore file or a permission setting. Do not assume a .gitignore-style file is honoured.',
      limitsTitle: 'What this does not prevent',
      limitsDesc:
        'This setup removes the file an agent could read by accident. It is not a sandbox:',
      limitsItems: [
        'An agent that can run shell commands with your cloud credentials can call aws ssm get-parameter, az keyvault secret show or envilder exec -- printenv and read every secret your identity can read.',
        'Once the app runs, it holds the values in memory and in its environment. An agent that can attach to it or read its logs can see what the app exposes.',
        'Deny rules are enforced by the agent, not by the operating system.',
      ],
      errorsTitle: 'Common errors',
      thMessage: 'Message',
      thFix: 'Fix',
      errEnvfileFix:
        'exec never uses a .env file. Remove --envfile, or use envilder (pull) if you really need the file.',
      errMissingFix:
        'A secret could not be read and the command was not started. The line under WHY? gives the reason (not found, access denied, expired session).',
      errSsoFix:
        'Your AWS SSO session expired. Run aws sso login --profile dev and start the command again.',
      whyTitle: 'Why not keep the .env file and just ignore it',
      whyItems: [
        'An ignore rule protects one agent. The file stays readable by every other tool, extension and process running as you.',
        "A .env file outlives the session: it keeps last month's values, and it gets copied to backups and to other machines.",
        'With exec the values exist only while your command runs, in that process. There is nothing on disk to forget about.',
      ],
      relatedTitle: 'Related docs',
      relatedExec: 'envilder exec reference: flags, exit codes and signals',
      relatedSecurity: 'Security: how Envilder handles secrets',
      relatedMap: 'Map file reference',
      relatedLocalstack: 'Run integration tests without a .env file',
    },
    crossLinks: {
      troubleshootSso: 'Troubleshooting: SsoSessionExpired',
      troubleshootNotFound: 'Troubleshooting: ParameterNotFound',
      troubleshootDenied:
        'Troubleshooting: AccessDeniedException on ssm:GetParameter',
      security: 'Security: where secret values go and what is written to disk',
      aiAgents: 'Keep AI coding agents from reading your .env',
      awsTroubleshootLead: 'If a command fails with one of these errors, see:',
    },
    navGuides: 'Guides',
    navProviders: 'Providers',
    hubCardsLabel: 'Documentation guides',
    pagerLabel: 'Documentation pages',
    sidebarGettingStarted: 'Getting started',
    sidebarRequirements: 'Requirements',
    sidebarInstallation: 'Installation',
    sidebarAwsSetup: 'AWS setup',
    sidebarAzureSetup: 'Azure setup',
    sidebarCli: 'CLI',
    sidebarMappingFile: 'Mapping file',
    sidebarPullCommand: 'Pull command',
    sidebarPushCommand: 'Push command',
    sidebarPushSingle: 'Push single',
    sidebarConfigPriority: 'Config priority',
    sidebarGha: 'GitHub Action',
    sidebarGhaSetup: 'Setup',
    sidebarGhaBasic: 'AWS example',
    sidebarGhaAzure: 'Azure example',
    sidebarGhaMultiEnv: 'Multi-environment',
    sidebarGhaInputs: 'Inputs & outputs',
    // AWS setup
    awsSetupTitle: 'AWS setup',
    awsSetupIntro:
      'Everything you need to use Envilder with AWS SSM Parameter Store.',
    awsSetupCredTitle: '1. Configure credentials',
    awsSetupCredDesc:
      'Envilder uses your AWS CLI credentials. Set up the default profile:',
    awsSetupCredProfile: 'Or use a named profile for multi-account setups:',
    awsSetupPermTitle: '2. Grant IAM permissions',
    awsSetupPermDesc: 'Your IAM user or role needs access to SSM parameters:',
    awsSetupPermOperation: 'Operation',
    awsSetupPermPermission: 'Permission',
    awsSetupPermPull: 'Pull',
    awsSetupPermPush: 'Push',
    awsSetupPolicyExample: 'Example IAM policy (scope to your path prefix):',
    awsSetupVerifyTitle: '3. Create a test parameter and verify',
    awsSetupVerifyDesc:
      'Push a test secret with Envilder, which also writes the map file, then pull it back to confirm everything works:',
    awsSetupVerifySuccess:
      'If you see ⭐ LEVEL CLEARED, your AWS setup is complete.',
    awsSetupVerifySdk:
      'Or load secrets directly from your app with the Python SDK:',
    // Azure setup
    azureSetupTitle: 'Azure setup',
    azureSetupIntro:
      'Everything you need to use Envilder with Azure Key Vault.',
    azureSetupCredTitle: '1. Authenticate with Azure',
    azureSetupCredDesc: 'Envilder uses Azure Default Credentials. Log in with:',
    azureSetupCredVault:
      'Provide the vault URL via $config in your map file or the --vault-url CLI flag.',
    azureSetupAccessTitle: '2. Configure vault access',
    azureSetupCheck: 'Check which access model your vault uses:',
    azureRbacTrue: 'true → Azure RBAC (recommended)',
    azureRbacFalse: 'false / null → Vault Access Policy (classic)',
    azureOptionA: 'Option A: Azure RBAC (recommended)',
    azureOptionB: 'Option B: Vault Access Policy',
    azureSetupPermTitle: '3. Required permissions',
    azureSetupPermOperation: 'Operation',
    azureSetupPermPermission: 'Permission',
    azureSetupPermPull: 'Pull',
    azureSetupPermPush: 'Push',
    azureSetupPullNote:
      'For pull-only access, Key Vault Secrets User role is sufficient.',
    azureSetupVerifyTitle: '4. Create a test secret and verify',
    azureSetupVerifyDesc:
      'Push a test secret with Envilder, which also writes the map file, then pull it back to confirm everything works:',
    azureSetupVerifySuccess:
      'If you see ⭐ LEVEL CLEARED, your Azure setup is complete.',
    azureSetupVerifySdk:
      'Or load secrets directly from your app with the Python SDK:',
    mapThDefault: 'Default',
    mapThDescription: 'Description',
    mapContentsTitle: 'Secret contents (the resolved values)',
    mapContentsIntro:
      'Envilder never rewrites a secret value: what the provider returns is what your application gets. The limits come from where the value is stored:',
    mapThStage: 'Stage',
    mapThLimit: 'Limit',
    mapContentsProvider: 'Provider',
    mapContentsProviderLimit:
      'AWS SSM: 4 KB (standard) or 8 KB (advanced tier). Azure Key Vault: 25 KB.',
    mapContentsEnvFile: '.env file (CLI, GitHub Action)',
    mapContentsEnvFileLimit:
      'Every value dotenv can represent. See the exception below.',
    mapContentsProcess: 'Process environment',
    mapContentsProcessLimit:
      'The operating system cannot store NUL (U+0000) in a variable, and Windows limits a variable to 32,767 characters.',
    mapContentsResolveOnly:
      "The SDKs' resolve-only APIs (resolve, ResolveFile, IConfiguration) keep values in memory and are subject to the provider limits only.",
    mapContentsWriterDesc:
      'The CLI writes each value so that dotenv reads back exactly the original string. The quoting is chosen automatically and checked by parsing the result before the file is written. The check uses dotenv’s grammar extended to keys with /, so for those keys it proves the value round-trips, not that Node.js dotenv loads them (it skips such lines):',
    mapContentsRoundTrip:
      '#, leading and trailing whitespace, quotes, backslashes, a literal \\n, real LF/CRLF line breaks and Unicode all round-trip. When the file already exists, each assignment is replaced in place (a multiline one entirely), and comments, ordering and line endings are preserved.',
    mapContentsUnrepresentableTitle: 'The one value a .env file cannot hold:',
    mapContentsUnrepresentableDesc:
      'a value containing all three quote characters (\', " and `) together with a line break, leading or trailing whitespace, or a #. The CLI stops with an error that names the variable and leaves the .env file unchanged. Store such a value encoded (for example base64) or read it with an SDK.',
    mapContentsExpansionTitle: 'Variable expansion:',
    mapContentsExpansionDesc:
      'Envilder writes references such as $HOME literally and dotenv does not expand them, but other loaders do. Docker Compose, for instance, expands an unquoted KEY=$HOME when it reads the file. Keep this in mind when a secret contains $.',
    examplesTitle: 'Runnable examples.',
    ghaSetupTitle: 'How the action works',
    ghaSetupDesc:
      'The action is a composite step: it installs Node.js 22, reads the map file, fetches each secret with the cloud credentials the job already has and masks every value in the log. By default it then exports the secrets to the environment of every later step of the job; with command or env-file it runs one command or writes a .env file instead. It does not sign in to AWS or Azure itself, so an earlier step (aws-actions/configure-aws-credentials or azure/login) must do that. Use the published macalbert/envilder/github-action@v0 tag; no build step is needed.',
    ghaPrerequisites: 'Prerequisites',
    ghaPrereqAws:
      'AWS: an IAM role that GitHub can assume, used through aws-actions/configure-aws-credentials.',
    ghaPrereqAzure:
      'Azure: an app registration with a federated credential, used through azure/login.',
    ghaPrereqMap: 'An envilder.json committed to your repository',
    ghaPullOnly: 'The GitHub Action only supports pull mode (no push).',
    ghaBasicTitle: 'AWS SSM Parameter Store with OIDC',
    ghaMultiEnvTitle: 'Multi-environment workflow',
    ghaExecTitle: 'Run one command with the secrets',
    ghaExecDesc:
      "With the command input, the action runs that command with bash, from the repository root, with the secrets in its environment, and ends the step with the command's exit code. The secrets are not exported, so later steps, including third-party actions, never see them. Use it when a single step needs the secrets and you want the smallest exposure.",
    ghaExecNote:
      'You can also run the CLI yourself with npx envilder exec --map=envilder.json -- <command> in a run step. It needs Node.js 22.12 or later (actions/setup-node), and its stderr must stay in the step log, because GitHub reads the masks from there.',
    ghaExecLink: 'Read the full exec guide →',
    ghaAzureTitle: 'Azure Key Vault with OIDC',
    ghaInputsTitle: 'Action inputs & outputs',
    ghaInputsSubtitle: 'Inputs',
    ghaOutputsSubtitle: 'Outputs',
    ghaInputRequired: 'Required',
    ghaInputDefault: 'Default',
    ghaInputDesc: 'Description',
    ghaOutputEnvPath:
      'Path to the generated .env file (empty unless env-file is set)',
    ghaThInput: 'Input',
    ghaThRequired: 'Required',
    ghaThOutput: 'Output',
    ghaYes: 'Yes',
    ghaNo: 'No',
    ghaInputMap: 'Path to JSON mapping file',
    ghaInputEnv:
      'Optional. Path to a .env file to write, for tools that need a file. Without env-file or command, the secrets go to the job environment',
    ghaInputProvider: 'aws or azure',
    ghaInputVault: 'Azure Key Vault URL',
    ghaInputCommand:
      'Optional. Command to run (with bash) with the secrets only in its environment. Cannot be combined with env-file',
    ghaModesTitle: 'Choosing a mode',
    ghaModesDesc:
      'The action has three modes, and the inputs you set pick one. The default needs nothing but map-file:',
    ghaModesThMode: 'Mode',
    ghaModesThSelect: 'How to select it',
    ghaModesThScope: 'Who can read the secrets',
    ghaModesThFile: 'Files written',
    ghaModeJob: 'Job environment (default)',
    ghaModeJobSelect: 'Only map-file',
    ghaModeJobScope: 'Every later step of the job',
    ghaModeCommand: 'Command',
    ghaModeCommandScope: 'Only that command and the processes it starts',
    ghaModeEnvFile: '.env file',
    ghaModeEnvFileScope: 'Any step or tool that reads the file',
    ghaModeJobFiles:
      "The runner's GITHUB_ENV file, in its temporary directory (no .env)",
    ghaModeCommandFiles: 'None',
    ghaModeEnvFileFiles: 'The .env file',
    ghaModesJobNote:
      'In the default mode the action appends the secrets to the GITHUB_ENV file of the runner, and the runner sets them in the environment of every step that runs after it in the same job, including third-party actions, Docker container actions and steps that run in a job container. Steps read them like any other variable: process.env.DB_PASSWORD, os.environ["DB_PASSWORD"] or $DB_PASSWORD. Other jobs do not get them, so each job that needs secrets runs the action again. A container you start yourself with docker run does not inherit them: pass them explicitly, for example with docker run -e DB_PASSWORD.',
    ghaModesEnvFileNote:
      'Use env-file only when a tool can read the secrets from a file and nothing else, for example docker compose --env-file. Prefer a path under runner.temp to keep the file out of the repository workspace. env-file and command cannot be combined.',
    ghaModesSafetyNote:
      'Not writing a .env file removes the most common way secrets leak from CI: a file picked up by upload-artifact, a cache, COPY . . in a Dockerfile or git add -A. Later tools can still write the variables to files, so treat build and test outputs as you would without Envilder. It also does not protect against malicious code in the job, which can read environment variables as easily as a file. Every mode masks the values in the log. The job environment and command modes are fail-closed: if any secret is missing or empty, the step fails and nothing is exported or started.',
    ghaPrereqCheckout:
      'actions/checkout before the action, so the map file exists on the runner.',
    ghaPrereqPermissions:
      'The id-token: write permission, so the job can request an OIDC token, plus contents: read.',
    ghaAwsTrustTitle: '1. Let GitHub assume an IAM role',
    ghaAwsTrustDesc:
      'Add token.actions.githubusercontent.com as an OpenID Connect identity provider in IAM (audience sts.amazonaws.com, once per account), then create a role with this trust policy. The sub condition limits it to one repository and branch; use repo:my-org/my-repo:environment:production to limit it to a GitHub environment instead.',
    ghaOidcSubjectNote:
      'On github.com, repositories created, renamed or transferred on or after 15 July 2026, and those opted in to immutable subject claims, get a sub that also carries the owner and repository IDs: repo:my-org@OWNER_ID/my-repo@REPO_ID:ref:refs/heads/main. Other repositories keep the name-only format shown above. Check the OIDC settings of your repository for the exact prefix and use the same value in the AWS trust policy and the Azure federated credential.',
    ghaAwsPolicyTitle: '2. Minimum permissions',
    ghaAwsPolicyDesc:
      "The action calls ssm:GetParameter with decryption, once per entry in the map file. It never lists, writes or deletes parameters, so this is the only permission the role needs. Scope it to your application's path:",
    ghaAwsKmsNote:
      'SecureString parameters encrypted with the default aws/ssm key need nothing else. If they use a customer managed KMS key, also allow kms:Decrypt on that key. The account shown in the log comes from sts:GetCallerIdentity, which needs no permission.',
    ghaWorkflowTitle: '3. Map file and workflow',
    ghaAwsMapDesc:
      'The map file is the same one you use with the CLI: each environment variable points to a parameter name.',
    ghaOutputTitle: 'Expected output',
    ghaOutputDesc:
      'The step log shows the mode, the AWS identity in use, each resolved variable with its value masked, and a summary:',
    ghaOutputMaskNote:
      "Every value is also registered with GitHub's add-mask command, so a later step that prints it shows *** instead. If you use env-file, the .env file stays on the runner; don't upload it as an artifact.",
    ghaAzureFedTitle: '1. Create a federated credential',
    ghaAzureFedDesc:
      'Create an app registration and its service principal, then add a federated credential that trusts tokens from one repository and branch. No client secret is created. The subject uses the same format as the AWS sub, including the immutable variant when your repository emits it.',
    ghaAzureRoleTitle: '2. Minimum role',
    ghaAzureRoleDesc:
      'Key Vault Secrets User lets the identity read secret values and nothing more. Assign it on the vault, not on the resource group or subscription:',
    ghaAzurePolicyNote:
      'If the vault uses access policies instead of Azure RBAC, grant get on secrets: az keyvault set-policy --name {VAULT} --spn {APP_ID} --secret-permissions get.',
    ghaAzureMapDesc:
      "With $config in the map file, the workflow doesn't need the provider or vault-url inputs. Key Vault names only allow letters, digits and hyphens, so Envilder converts paths: /myapp/prod/stripe-key is read as myapp-prod-stripe-key (leading slash removed, slashes turned into hyphens).",
    ghaAzureInputsNote:
      'The client, tenant and subscription IDs identify the app; they are not credentials, so repository variables are enough. When set, the provider and vault-url inputs override $config in the map file.',
    ghaMultiEnvDesc:
      "Keep one map file per environment and pick it from the workflow input. A job that sets environment gets an OIDC token whose sub ends in :environment:<name> instead of :ref:refs/heads/main, so each environment's AWS trust policy (or Azure federated credential) must use that subject: repo:my-org/my-repo:environment:production, or repo:my-org@OWNER_ID/my-repo@REPO_ID:environment:production if your repository emits immutable subjects. Each GitHub environment can then hold its own role ARN and protection rules.",
    ghaWhyTitle: 'Why not copy the secrets into GitHub Secrets',
    ghaWhyDesc:
      'Copying values into repository secrets works until a value changes. From then on there are two copies:',
    ghaWhyRotationLabel: 'Rotation:',
    ghaWhyRotation:
      'when a secret is rotated in SSM or Key Vault, every repository with a copy keeps deploying the old value until someone updates it by hand.',
    ghaWhyAuditLabel: 'Drift and audit:',
    ghaWhyAudit:
      "GitHub Secrets can't be read back, so you can't check whether the copy still matches the source. Reading from the cloud is recorded with the role or app behind each request: in CloudTrail on AWS, and in the Key Vault audit logs on Azure once diagnostic settings are enabled for the vault.",
    ghaWhyKeysLabel: 'Long-lived keys:',
    ghaWhyKeys:
      'copying secrets usually comes with an AWS access key or Azure client secret stored in GitHub as well. With OIDC the job gets a short-lived token, and nothing stored in GitHub works outside the workflow.',
    ghaWhyListLabel: 'One list:',
    ghaWhyList:
      'the map file is versioned with the code, reviewed in pull requests, and is the same file developers use locally with the CLI.',
    ghaWhyWhenSecrets:
      'GitHub Secrets is still a good fit for values that only exist for the pipeline, such as a token for a third-party deploy service.',
    ghaErrorsTitle: 'Common errors',
    ghaErrorsDesc:
      'Messages as they appear in the step log, and how to fix them. Envilder masks the secret path it prints next to each variable, except for the last three characters. Messages that come from AWS or Azure are shown as they are and can include the full parameter or resource name.',
    ghaErrMapTitle: "The map file can't be read",
    ghaErrMapFix:
      'The checkout step is missing or runs after the action, or map-file points to the wrong place. Paths are relative to the repository root.',
    ghaErrAssumeTitle: "The role can't be assumed",
    ghaErrAssumeFix:
      'This comes from aws-actions/configure-aws-credentials, before Envilder runs. Check that the workflow has id-token: write and that the sub in the trust policy matches the repository, branch or environment exactly, in the subject format your repository uses (with or without immutable IDs). Tag, pull_request and environment jobs produce a different sub.',
    ghaErrNoCredsTitle: 'No AWS credentials',
    ghaErrNoCredsFix:
      "No step signed the job in to AWS before the action. Add aws-actions/configure-aws-credentials above it, in the same job: credentials don't carry over between jobs.",
    ghaErrDeniedTitle: 'Access denied to a parameter',
    ghaErrDeniedFix:
      "The role is valid but its policy doesn't cover that parameter. Check the path in Resource and the region in the ARN, which must match the aws-region of the credentials step.",
    ghaErrExpiredTitle: 'Expired credentials',
    ghaErrExpiredFix:
      "The role session ended before the step ran (one hour by default). Run Envilder right after the credentials step, or raise role-duration-seconds together with the role's maximum session duration.",
    ghaErrNotFoundTitle: 'Parameter or secret not found',
    ghaErrNotFoundFix:
      'Check the name, the region and, on Azure, the converted name. In the default mode and with command, a missing or empty secret fails the step: nothing is exported and the command does not start. With env-file it is a warning, not a failure: the step still succeeds, with fewer secrets in the summary than in the map. In a new .env file the variable is left out. If the file already existed (committed, cached or written by an earlier step), its old value is kept, so delete the file before the action when a stale value must not survive. If a missing value must stop the deploy, use the default mode or command instead of env-file.',
    ghaErrVaultUrlTitle: 'Azure vault URL missing',
    ghaErrVaultUrlFix:
      'Set the vault-url input or $config.vaultUrl in the map file. Use the vault URI shown in the Azure portal, for example https://my-vault.vault.azure.net.',
    ghaErrAzureDeniedTitle: 'Access denied on Azure Key Vault',
    ghaErrAzureDeniedFix:
      "azure/login worked but the identity has no data-plane role on the vault. Assign Key Vault Secrets User on the vault and wait a few minutes, since role assignments take time to propagate. Vaults that use access policies report instead that the identity doesn't have secrets get permission.",
    ghaErrProfileTitle: 'AWS profile in the map file',
    ghaErrProfileFix:
      'If envilder.json sets $config.profile for local use, the action passes that profile to the AWS SDK. GitHub runners have no AWS profiles, and with a profile set the SDK ignores the credentials from configure-aws-credentials. Remove the profile from the map used in CI, or keep a separate map for CI.',
    ghaRelatedTitle: 'Related pages',
    ghaRelatedAws:
      'AWS SSM Parameter Store setup: credentials, IAM permissions and a quick check',
    ghaRelatedAzure:
      'Azure Key Vault setup: RBAC or access policies and a quick check',
    ghaRelatedMap: 'Map file reference: $config, providers and secret paths',
    ghaRelatedRepo: 'Action source code and README on GitHub',
    // SDKs
    sidebarSdks: 'SDKs',
    sidebarSdkDotnet: '.NET SDK',
    sidebarSdkPython: 'Python SDK',
    sidebarSdkNodejs: 'Node.js SDK',
    sdkDotnetTitle: '.NET SDK',
    sdkDotnetDesc:
      'How do you load AWS SSM Parameter Store or Azure Key Vault secrets into a .NET application without a .env file? Add the Envilder NuGet package and call AddEnvilder on your configuration: the secrets listed in envilder.json are resolved at startup and read like any other configuration key.',
    sdkDotnetInstall: 'Install',
    sdkDotnetOneLiner: 'One-liner: resolve + inject',
    sdkDotnetOneLinerDesc:
      'Resolve secrets from the map file and inject into Environment in a single call:',
    sdkDotnetResolve: 'Resolve without injecting',
    sdkDotnetResolveDesc:
      'Get secrets as a dictionary without modifying the environment:',
    sdkDotnetFluent: 'Fluent builder with overrides',
    sdkDotnetFluentDesc:
      'Override provider settings programmatically using the fluent API:',
    sdkDotnetEnvLoading: 'Environment-based loading',
    sdkDotnetEnvLoadingDesc:
      'Route secret loading based on your current environment. Each environment maps to its own secrets file:',
    sdkDotnetValidation: 'Secret validation',
    sdkDotnetValidationDesc:
      'Opt-in validation ensures all resolved secrets have non-empty values:',
    sdkDotnetQuickStartResolve: 'Advanced: full programmatic control',
    sdkDotnetQuickStartResolveDesc:
      'Parse the map file, resolve secrets, and inject them into environment variables:',
    sdkDotnetFullDocs: 'Full documentation →',
    sdkDotnetExamplesDesc:
      'xUnit test projects with Testcontainers and Aspire resolve a map file against AWS SSM and Azure Key Vault (emulated with LocalStack for AWS and LocalStack for Azure) and pass the values to containers, with no .env file:',
    sdkDotnetPrereqTitle: 'Prerequisites',
    sdkDotnetPrereqDesc:
      'The package targets .NET Standard 2.0, so it runs on any in-support .NET release (its tests run on .NET 10, the current LTS). Each provider uses its own default credential chain:',
    sdkDotnetPrereqAws:
      'AWS: the default AWS credential chain (environment variables, shared credentials file, SSO or an IAM role). Set "profile" in $config to use a named profile.',
    sdkDotnetPrereqAzure:
      'Azure: DefaultAzureCredential (az login, managed identity or environment variables).',
    sdkDotnetIamTitle: 'Minimum IAM policy for AWS SSM',
    sdkDotnetIamDesc:
      'The SDK only reads parameters, so ssm:GetParameter on your path prefix is enough. Replace the region, account ID and prefix:',
    sdkDotnetIamKms:
      'Values are read with decryption. SecureString parameters encrypted with the default aws/ssm key need nothing more; if they use a customer-managed KMS key, also allow kms:Decrypt on that key.',
    sdkDotnetRbacTitle: 'Minimum RBAC role for Azure Key Vault',
    sdkDotnetRbacDesc:
      'Reading secrets only needs the Key Vault Secrets User role. Scope it to the vault, not the subscription:',
    sdkDotnetRbacNote:
      'If the vault still uses access policies instead of RBAC, grant only the get secret permission:',
    sdkDotnetMapTitle: 'The map file',
    sdkDotnetMapDesc:
      'The same envilder.json drives the examples below. Keys become configuration keys or environment variable names; values are parameter paths in SSM:',
    sdkDotnetMapAzureDesc:
      'For Key Vault, set the provider and the vault URL in $config. Values are Key Vault secret names:',
    sdkDotnetMapAzureNote:
      'The .NET SDK sends names to Key Vault as written, except that slashes become hyphens, like the CLI: a path such as /myapp/prod/db-password is read as myapp-prod-db-password. Any other character Key Vault rejects (for example _ or .) fails with its own error.',
    sdkDotnetAspTitle: 'ASP.NET Core with IConfiguration',
    sdkDotnetAspDesc:
      'Call AddEnvilder right after CreateBuilder. Keys are read exactly as written in the map file, so use environment-variable-style names: the same file then also works with the CLI and the other SDKs.',
    sdkDotnetAspOutput: 'Calling the endpoint returns:',
    sdkDotnetAspNote:
      'Secrets are resolved once, while the configuration is built, with one request per entry in the map. Values do not refresh while the app runs: restart it to pick up a rotated secret. A secret that does not exist is skipped without an error, so check the keys your app cannot start without.',
    sdkDotnetDiTitle: 'Dependency injection',
    sdkDotnetDiDesc:
      'AddEnvilder on IServiceCollection registers an EnvilderClient and the parsed map file as singletons, for code that resolves secrets on demand:',
    sdkDotnetWorkerTitle: 'Worker or console app without DI',
    sdkDotnetWorkerDesc:
      'No host is needed. Resolve the map with Env, validate it and use the dictionary directly:',
    sdkDotnetWorkerOutput: 'Output when both secrets resolve:',
    sdkDotnetWorkerHost:
      'In a Worker Service, call Env.Load before creating the host. The values become process environment variables, which the host configuration already reads, so double underscores work as section separators (Payments__ApiKey is read as Payments:ApiKey).',
    sdkDotnetPrecTitle: 'Combining with appsettings.{Environment}.json',
    sdkDotnetPrecDesc:
      'ASP.NET Core applies configuration sources in order and the last one wins. The default host adds them from lowest to highest priority:',
    sdkDotnetPrec1: 'appsettings.json',
    sdkDotnetPrec2: 'appsettings.{Environment}.json',
    sdkDotnetPrec3: 'User secrets (Development only)',
    sdkDotnetPrec4: 'Environment variables',
    sdkDotnetPrec5: 'Command-line arguments',
    sdkDotnetPrec6:
      'Envilder, when added after CreateBuilder as in the example above',
    sdkDotnetPrecEnvilder:
      'Because AddEnvilder runs after CreateBuilder, its secrets override every default source, including the command line. Keep non-secret defaults in appsettings and let Envilder supply only secrets. A key skipped because its secret does not exist does not erase anything: the appsettings value stays in effect.',
    sdkDotnetPrecMissing:
      'To let environment variables win again in a given deployment, add that source after Envilder:',
    sdkDotnetPerEnvDesc:
      'To use a different map per environment, build the file name from the environment name:',
    sdkDotnetExecTitle: 'Without the SDK: envilder exec',
    sdkDotnetExecDesc:
      'If the app only needs the values as environment variables, skip the package and let the CLI start it. The secrets are passed to the process, no .env file is written, and the command does not start if a secret cannot be resolved:',
    sdkDotnetExecKeys:
      'The .NET environment variable provider turns double underscores into section separators, so a map key such as ConnectionStrings__Default is read as ConnectionStrings:Default with no extra code.',
    sdkDotnetExecLink: 'envilder exec reference →',
    sdkDotnetErrTitle: 'Common errors',
    sdkDotnetErrIntro:
      'Each message below is the exact text raised by the SDK or returned by the cloud provider.',
    sdkDotnetErrExpiredTitle: 'ExpiredCredentialsException',
    sdkDotnetErrExpiredFix:
      'The security token or SSO session has expired. Refresh the credentials (aws sso login for SSO) and run again. The original AWS exception is in InnerException.',
    sdkDotnetErrSsoTitle: 'SsoSessionExpiredException',
    sdkDotnetErrSsoFix:
      "Run the command in the message. Without a profile in $config the message reads: Your AWS SSO session has expired. Run 'aws sso login' and re-run this command. The ProfileName property holds the profile, or null.",
    sdkDotnetErrMissingTitle: 'Missing parameter or secret',
    sdkDotnetErrMissingFix:
      'A parameter or secret that does not exist is skipped without an error: the key is absent from the dictionary and from IConfiguration. ValidateSecrets throws only when nothing resolved or a value is empty, so also check the keys you depend on (for example with TryGetValue) and verify the path in the map.',
    sdkDotnetErrDeniedTitle: 'Access denied',
    sdkDotnetErrDeniedAwsFix:
      'The identity lacks ssm:GetParameter on that parameter. Compare the Resource ARN, including the region, with the policy above.',
    sdkDotnetErrDeniedAzureFix:
      'Assign Key Vault Secrets User on the vault. Role assignments can take a few minutes to propagate.',
    sdkDotnetErrAzureNameTitle: 'Secret not found on Azure',
    sdkDotnetErrAzureNameFix:
      'The SDK sends each value as written, except that slashes become hyphens: a path-style name such as /myapp/prod/db-password is read as myapp-prod-db-password, like the CLI does. If the secret is still not found, check that the vault holds a secret with that name; names that differ only in case are the same secret.',
    sdkDotnetErrConfigTitle: 'Configuration errors',
    sdkDotnetErrMessageHeader: 'Message',
    sdkDotnetErrFixHeader: 'Fix',
    sdkDotnetErrCfgFile:
      'The path is relative to the working directory, not the project folder. Copy the file to the output directory or pass an absolute path.',
    sdkDotnetErrCfgVault:
      'Add "vaultUrl" to $config, or pass it with EnvilderOptions.',
    sdkDotnetErrCfgProfileAzure:
      'Remove "profile" from $config: it only applies to AWS.',
    sdkDotnetErrCfgVaultAws: 'Remove "vaultUrl", or set "provider" to "azure".',
    sdkDotnetErrCfgProfileMissing:
      'Check the name in ~/.aws/credentials or ~/.aws/config, or remove "profile" to use the default credential chain.',
    sdkDotnetBeforeTitle: 'What this replaces',
    sdkDotnetBeforeDesc:
      'The usual alternatives are a .env file copied between machines, or a hand-written script that calls the AWS or Azure SDK. The first leaves plaintext secrets on disk; the second is code every service must maintain. Here the versioned envilder.json lists only paths, and the values stay in your vault.',
    sdkDotnetRelatedTitle: 'Related guides',
    sdkDotnetRelatedMap: 'Map file reference',
    sdkDotnetRelatedAws: 'AWS SSM setup',
    sdkDotnetRelatedAzure: 'Azure Key Vault setup',
    sdkDotnetRelatedExec: 'envilder exec reference',
    sdkPythonTitle: 'Python SDK',
    sdkPythonDesc:
      'Load secrets directly into your Python application at startup. One-liner setup or fine-grained control with the fluent builder.',
    sdkPythonInstall: 'Install',
    sdkPythonQuickStart: 'Quick start: one-liner',
    sdkPythonQuickStartDesc:
      'Load secrets from a map file and inject them into the environment:',
    sdkPythonEnvLoading: 'Environment-based loading',
    sdkPythonEnvLoadingDesc:
      'Recommended for multi-environment apps. Map each environment to its own secrets file:',
    sdkPythonResolve: 'Resolve without injecting',
    sdkPythonResolveDesc:
      'Get secrets as a dictionary without modifying the environment:',
    sdkPythonFluent: 'Fluent builder with overrides',
    sdkPythonFluentDesc:
      'Override provider settings programmatically using the fluent API:',
    sdkPythonValidation: 'Secret validation',
    sdkPythonValidationDesc:
      'Opt-in validation ensures all resolved secrets have non-empty values:',
    sdkPythonFullDocs: 'Full documentation →',
    sdkPythonExamplesDesc:
      'A pytest project with Testcontainers resolves a map file against AWS SSM and Azure Key Vault (emulated with LocalStack for AWS and LocalStack for Azure) and passes the values to containers, with no .env file:',
    sdkNodejsTitle: 'Node.js SDK',
    sdkNodejsDesc:
      'Load secrets directly into your Node.js application at startup. Async-first API with one-liner facade or fluent builder for full control.',
    sdkNodejsInstall: 'Install',
    sdkNodejsQuickStart: 'Quick start: one-liner',
    sdkNodejsQuickStartDesc:
      'Load secrets from a map file and inject them into process.env:',
    sdkNodejsResolve: 'Resolve without injecting',
    sdkNodejsResolveDesc:
      'Get secrets as a Map without modifying the environment:',
    sdkNodejsFluent: 'Fluent builder with overrides',
    sdkNodejsFluentDesc:
      'Override provider settings programmatically using the fluent API:',
    sdkNodejsEnvLoading: 'Environment-based loading',
    sdkNodejsEnvLoadingDesc:
      'Recommended for multi-environment apps. Map each environment to its own secrets file:',
    sdkNodejsValidation: 'Secret validation',
    sdkNodejsValidationDesc:
      'Opt-in validation ensures all resolved secrets have non-empty values:',
    sdkContractValidation: 'Map file contract validation',
    sdkContractValidationDesc:
      'Check, without loading anything and without using or printing any value, that the map file is valid and that every declared secret exists with the current credentials: the same check as envilder validate. Expected validation failures are returned in the result instead of thrown; a missing map file still throws. Each key reports exists, missing, access_denied, authentication_failed or provider_error:',
    sdkContractValidationLoadDesc:
      'To fail the load instead, enable contract validation on the builder. The check runs once before resolving and the error names the failing keys, never their values. It is off by default, so a normal load makes no extra provider call. Unlike secret validation, which checks resolved values, it checks the map file and the keys before resolving:',
    sdkContractValidationCliLink:
      'See the envilder validate reference for the statuses and the permissions the check needs →',
    sdkCustomProvider: 'Custom provider and test fakes',
    sdkCustomProviderDesc:
      'Pass your own provider instance to the builder instead of the one it builds from $config. The map file is still validated as usual, so you can test your startup code against an in-memory fake, with no cloud account, emulator or environment variables. Implement the existence checker as well so contract validation can check each key; without it, every key is reported as provider_error:',
    sdkCustomProviderGuideLink: 'Full guide: custom secret provider →',
    sdkNodejsFullDocs: 'Full documentation →',
    sdkNodejsExamplesDesc:
      'A Vitest project with Testcontainers and an Aspire TypeScript AppHost resolve a map file against AWS SSM and Azure Key Vault (emulated with LocalStack for AWS and LocalStack for Azure) and pass the values to containers, with no .env file:',
    pagerPrev: 'Previous',
    pagerNext: 'Next',
  },
};
