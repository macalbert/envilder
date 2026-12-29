# Envilder Infrastructure as Code (IaC)

AWS CDK project that deploys the Envilder static website (S3 + CloudFront + Route53).

## Prerequisites

- **Node.js**: 22+
- **pnpm**: Latest version
- **AWS CLI**: Configured credentials
- **AWS CDK**: v2.x (installed via pnpm)

## Getting Started

```bash
cd src/iac
pnpm install
```

## Available Commands

| Command | Description |
| ------------- | ---------------------------------------- |
| `pnpm build` | Compile TypeScript |
| `pnpm watch` | Watch for changes and compile |
| `cdk deploy` | Deploy stacks to AWS |
| `cdk diff` | Preview changes against deployed state |
| `cdk synth` | Generate CloudFormation templates |
| `cdk destroy` | Remove deployed stacks |

## Project Structure

```text
src/iac/
├── app/              # Entry point and deployment config
├── domain/           # Models, ports, errors, validation
├── application/      # Use case handler (DeployInfrastructureHandler)
└── infrastructure/   # Adapters: logging, path, naming, CDK stacks
```

Buildspecs live at `buildspecs/iac/` in the repository root.

## Deployment

```bash
pnpm build && cdk synth
cdk diff
cdk deploy
```

## Daily Adoption Numbers

The home page shows GitHub stars and last-month downloads. A private Lambda
(no function URL; only its daily EventBridge schedule invokes it) reads the
public registry APIs and writes `data/adoption.json` to the website bucket.
The website build reads that file from the live site, and the page replaces
the build-time numbers, the header's star count included, with the current file. The site deployment excludes the
file, so a deploy never deletes it. Until the first run writes it, the page
shows no numbers.

If some sources fail, their numbers are left out and the page hides them until
the next run. If the page cannot read the file, it keeps the build-time ones. If all fail, the Lambda throws and the previous file stays.

The Lambda is a .NET 11 project in `src/lambdas/adoption-stats`:

| Folder | Holds |
| ------ | ----- |
| `Domain` | What a month of downloads is, which figures get published, and the ports |
| `Application` | The use case: read every source, build the report, store it |
| `Infrastructure` | One adapter per registry, and the S3 store |

Lambda has no managed runtime for .NET 11, so the package brings its own and
runs on `provided.al2023` (ARM64). AWS patches the operating system but not
the bundled .NET: each website deploy publishes it again with the latest
11.x patch. Publish it before running any `cdk` command:

```bash
dotnet publish src/lambdas/adoption-stats/AdoptionStats.csproj --runtime linux-arm64 --self-contained --output src/lambdas/adoption-stats/publish
```

Deploy the website stack from the workflow, or from Linux or macOS: Windows
does not mark `bootstrap` as executable, so Lambda could not start it.

NuGet only publishes all-time totals, so its number comes from the weekly
averages of NuGet Trends: the last complete week minus the one four weeks
earlier.

The website deploy role gets its EventBridge permissions from
`GitHubOidcRolesStack`, so the order of the deploys matters:

- To add the schedule, deploy the roles stack first, then the website stack.
- To remove it, deploy the website stack first, then the roles stack. In the
  reverse order the website deploy cannot delete the schedule, and a maintainer
  has to restore the permissions to finish the cleanup.

Rolling the website back to a version without this Lambda deletes
`data/adoption.json`, because that version does not exclude it from the deploy.
Nothing needs restoring: after rolling forward, the next daily run writes it
again, or invoke `<stack>-AdoptionStats` by hand to have it at once.

## GitHub Actions Roles

`GitHubOidcRolesStack` (`macalbert-envilder-githuboidcroles-production-stack`)
defines the IAM roles that this repository's workflows assume through the
account's GitHub OIDC provider. The provider is shared with other
repositories, so the stack references it and does not create it.

| Role | Trusted subjects | Permissions | Used by |
| ---- | ---------------- | ----------- | ------- |
| `envilder-github-tests` | `repo:macalbert/envilder:pull_request`, `repo:macalbert/envilder:ref:refs/heads/main` | Read, write and delete per-run parameters under `/Test/*/*`; read `/Test/Token` and `/envilder/development/localstack/authToken` | Test, coverage and package publish workflows (`AWS_ROLE_TO_ASSUME` repository secret) |
| `envilder-github-website-deploy` | `repo:macalbert/envilder:environment:production` | Assume the deploy, file publishing and lookup roles of the `envweb` CDK bootstrap | `publish-website.yml` (`AWS_DEPLOY_ROLE_TO_ASSUME` secret of the `production` environment) |

Pull requests from forks get no OIDC token, so they cannot assume either
role. Running a test workflow by hand from a branch other than `main` cannot
assume the tests role either: open a pull request instead.

The `production` environment must only allow the `main` branch. GitHub
creates an environment without protection the first time a job uses it, so
configure it before the workflow change reaches `main`.

## Website Bootstrap

The website and public files stacks deploy through a CDK bootstrap of their
own, with the `envweb` qualifier. Its CloudFormation execution role gets the
`envilder-website-cfn-execution` managed policy instead of
`AdministratorAccess`, so a website deploy can only change:

- the website buckets, CloudFront resources and the hosted zone records;
- Lambda functions and roles whose names start with the website stack names;
- the `<stack>-AdoptionStats` EventBridge schedule.

CloudFront distributions, origin access identities and controls, and response
headers policies support no tag conditions, so the policy names the deployed
ones by ID (`websiteDeployment.cloudFront` in `bin/main.ts`). A deploy can
still create new ones, and new distributions only with the stack tags
(`Project=envilder`, `Environment`, `StackId`), but it cannot change any
other. If it replaces one, add the new ID and deploy the roles stack before
the website stacks can change it again. DNS changes are
limited to the website records (`A` and `AAAA`).

It can only create or change those roles when they carry the
`envilder-website-lambda-boundary` permissions boundary, which grants no IAM
or STS actions.

Every role of the `envweb` bootstrap also carries the
`envilder-website-bootstrap-boundary` permissions boundary. It only allows
CloudFormation writes on the website stacks, so the bootstrap deploy role
cannot update or delete other stacks, which keep their own execution role.
All three policies are defined in `GitHubOidcRolesStack`.

The default CDK bootstrap keeps `AdministratorAccess` for stacks that
maintainers deploy, such as `GitHubOidcRolesStack`. The website deploy role
cannot assume its roles.

## Deploying the Roles and the Website Bootstrap

Run these from a maintainer machine. The CDK app also builds the website
stack, which needs the built site:

```bash
pnpm --filter @envilder/website build
cd src/iac && pnpm build
cdk deploy macalbert-envilder-githuboidcroles-production-stack
cdk bootstrap aws://<account>/<region> --qualifier envweb --toolkit-stack-name CDKToolkit-envweb --cloudformation-execution-policies <WebsiteExecutionPolicyArn> --custom-permissions-boundary envilder-website-bootstrap-boundary --apply-permissions-boundary-to-all-roles
cdk deploy macalbert-envilder-website-production-stack macalbert-envilder-files-production-stack --no-previous-parameters
```

`<WebsiteExecutionPolicyArn>` is an output of the roles stack. The last
command moves both website stacks to the `envweb` bootstrap, which proves
the execution policy before CI relies on it. `--no-previous-parameters` is
needed on that first move only: by default CDK keeps the stacks'
`BootstrapVersion` parameter, which still points to the default bootstrap's
version parameter, and the `envweb` execution role cannot read it.

Then, before the workflow change reaches `main`:

1. Create the `production` environment and allow only the `main` branch.
2. Set its `AWS_DEPLOY_ROLE_TO_ASSUME` secret to the `WebsiteDeployRoleArn`
   stack output.
3. Set the `AWS_ROLE_TO_ASSUME` repository secret to the `TestsRoleArn` stack
   output.
