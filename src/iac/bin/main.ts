#!/usr/bin/env node
import path from "node:path";
import type { Environment, Stack } from "aws-cdk-lib";
/**
 * CDK Infrastructure Deployment Entry Point
 */
import { App, DefaultStackSynthesizer } from "aws-cdk-lib";
import { AppEnvironment } from "../lib/core/types";
import type { WebsiteCloudFrontResourceIds } from "../lib/stacks/websiteDeploymentPolicies";
import {
	GitHubOidcRolesStack,
	type TestParameterPaths,
} from "../lib/stacks/githubOidcRolesStack";
import { PublicFilesStack } from "../lib/stacks/publicFilesStack";
import { StaticWebsiteStack } from "../lib/stacks/staticWebsiteStack";

// ============================================================================
// Types
// ============================================================================

interface StaticWebsiteConfig {
	name: string;
	projectPath: string;
	subdomain?: string;
}

interface PublicFilesConfig {
	name: string;
	subdomain: string;
	certificateId: string;
}

interface WebsiteBootstrapConfig {
	/** CDK bootstrap qualifier reserved for the website stacks. */
	qualifier: string;
	executionPolicyName: string;
	lambdaBoundaryName: string;
	bootstrapBoundaryName: string;
	/** Deployed CloudFront resources of the website stacks. */
	cloudFront: WebsiteCloudFrontResourceIds;
}

interface GitHubOidcRolesConfig {
	name: string;
	githubOwner: string;
	deployEnvironment: string;
	testParameters: TestParameterPaths;
	websiteDeployment: WebsiteBootstrapConfig;
}

interface DeploymentConfig {
	repoName: string;
	branch: string;
	environment: AppEnvironment;
	domain: {
		name: string;
		certificateId: string;
		hostedZoneId: string;
	};
	stacks: {
		frontend: {
			staticWebsites: readonly StaticWebsiteConfig[];
		};
		publicFiles?: PublicFilesConfig;
		githubOidcRoles?: GitHubOidcRolesConfig;
	};
	rootPath?: string;
}

// ============================================================================
// Configuration
// ============================================================================

const config: DeploymentConfig = {
	repoName: "envilder",
	branch: "main",
	environment: AppEnvironment.Production,
	domain: {
		name: "envilder.com",
		certificateId: "e04983fe-1561-4ebe-9166-83f77789964a",
		hostedZoneId: "Z0718467FEEOZ35UNCTO",
	},
	stacks: {
		frontend: {
			staticWebsites: [
				{
					name: "Website",
					projectPath: "src/website/dist",
				},
			],
		},
		publicFiles: {
			name: "Files",
			subdomain: "files",
			// *.envilder.com
			certificateId: "b5de0685-2e52-4ceb-9cb2-d66b164a791e",
		},
		githubOidcRoles: {
			name: "GitHubOidcRoles",
			githubOwner: "macalbert",
			deployEnvironment: "production",
			testParameters: {
				// e2e/cli.test.ts writes, reads and deletes /Test/<runId>/*.
				// One level deeper than /Test, so shared fixtures stay read-only.
				readWrite: ["/Test/*/*"],
				// The GitHub Action test reads /Test/Token; the SDK test
				// fixtures resolve the LocalStack token from the root
				// envilder.json.
				readOnly: ["/Test/Token", "/envilder/development/localstack/authToken"],
			},
			// The website stacks deploy through their own CDK bootstrap,
			// whose execution role can only change website resources.
			websiteDeployment: {
				qualifier: "envweb",
				executionPolicyName: "envilder-website-cfn-execution",
				lambdaBoundaryName: "envilder-website-lambda-boundary",
				bootstrapBoundaryName: "envilder-website-bootstrap-boundary",
				// IDs of the deployed CloudFront resources (envilder-Website and
				// envilder-Files). Add the new ID when a deploy replaces one.
				cloudFront: {
					distributionIds: ["E17IZFHM9V93LK", "E1AA9DO1YH8CQO"],
					originAccessIdentityIds: ["E1U6JJZ6SCU11P"],
					originAccessControlIds: ["E2XCBHX4RC5BRY"],
					responseHeadersPolicyIds: [
						"acbd0815-ea09-4e81-8e00-74d30f539e01",
						"961ee9ee-d0ed-45dc-90f4-3c80c5fb3a17",
					],
				},
			},
		},
	},
};

// ============================================================================
// Utils
// ============================================================================

/** Output of publishing the Lambda in src/lambdas/adoption-stats. */
const ADOPTION_STATS_PUBLISH_PATH = "src/lambdas/adoption-stats/publish";

function getRootPath(rootPath?: string): string {
	return rootPath ?? path.resolve(__dirname, "../../..");
}

function resolveFullPath(rootPath: string, relativePath: string): string {
	return path.join(rootPath, relativePath);
}

function logInfo(message: string): void {
	process.stderr.write(`${message}\x1b[E\n`);
}

function logError(error: Error): void {
	process.stderr.write(`\x1b[31m❌ Error: ${error.message}\x1b[0m\x1b[E\n`);
	if (error.stack) {
		process.stderr.write(`${error.stack}\x1b[E\n`);
	}
}

function logTable(
	entries: ReadonlyArray<{ label: string; value: string }>,
): void {
	const MAX_VALUE_WIDTH = 40;
	const truncate = (s: string) =>
		s.length > MAX_VALUE_WIDTH ? `…${s.slice(-(MAX_VALUE_WIDTH - 1))}` : s;

	const rows = entries.map(({ label, value }) => ({
		label,
		value: truncate(value),
	}));

	const maxLabel = Math.max(...rows.map((e) => e.label.length));
	const maxValue = Math.max(...rows.map((e) => e.value.length));
	const header = " 📁 Deployment Info ";
	const innerWidth = maxLabel + maxValue + 4;
	const padding = Math.max(0, innerWidth - header.length);

	const nl = "\x1b[E\n";

	process.stderr.write(nl);
	process.stderr.write(`╭─${header}${"─".repeat(padding)}╮${nl}`);
	for (const { label, value } of rows) {
		process.stderr.write(
			`│ ${label.padEnd(maxLabel)} │ ${value.padEnd(maxValue)} │${nl}`,
		);
	}
	process.stderr.write(
		`╰${"─".repeat(maxLabel + 2)}┴${"─".repeat(maxValue + 2)}╯${nl}`,
	);
	process.stderr.write(nl);
}

export function validateConfig(config: DeploymentConfig): void {
	const errors: string[] = [];

	if (!config.repoName || config.repoName.trim() === "") {
		errors.push("repoName is required and cannot be empty");
	}

	if (!config.branch || config.branch.trim() === "") {
		errors.push("branch is required and cannot be empty");
	}

	if (config.environment === undefined || config.environment === null) {
		errors.push("environment is required and cannot be empty");
	}

	if (!config.domain) {
		errors.push("domain configuration is required");
	} else {
		if (!config.domain.name || config.domain.name.trim() === "") {
			errors.push("domain.name is required and cannot be empty");
		}
		if (
			!config.domain.certificateId ||
			config.domain.certificateId.trim() === ""
		) {
			errors.push("domain.certificateId is required and cannot be empty");
		}
		if (
			!config.domain.hostedZoneId ||
			config.domain.hostedZoneId.trim() === ""
		) {
			errors.push("domain.hostedZoneId is required and cannot be empty");
		}
	}

	if (!config.stacks) {
		errors.push("stacks configuration is required");
	} else {
		if (!config.stacks.frontend) {
			errors.push("stacks.frontend is required");
		} else {
			const { staticWebsites } = config.stacks.frontend;
			if (staticWebsites) {
				for (const [index, website] of staticWebsites.entries()) {
					if (!website.name || website.name.trim() === "") {
						errors.push(`frontend.staticWebsites[${index}].name is required`);
					}
					if (!website.projectPath || website.projectPath.trim() === "") {
						errors.push(
							`frontend.staticWebsites[${index}].projectPath is required`,
						);
					}
				}
			}
		}
	}

	if (errors.length > 0) {
		throw new Error(
			`Configuration validation failed with ${errors.length} error(s):\n${errors.join("\n")}`,
		);
	}
}

// ============================================================================
// Deployment
// ============================================================================

export function deploy(configOverride?: DeploymentConfig): Stack[] {
	const effectiveConfig = configOverride ?? config;
	const rootPath = getRootPath(effectiveConfig.rootPath);

	try {
		validateConfig(effectiveConfig);

		// Log deployment info
		const entries: Array<{ label: string; value: string }> = [
			{ label: "Repository", value: effectiveConfig.repoName },
			{ label: "Branch", value: effectiveConfig.branch },
			{ label: "Environment", value: String(effectiveConfig.environment) },
		];

		if (process.env.CDK_DEFAULT_REGION) {
			entries.push({ label: "Region", value: process.env.CDK_DEFAULT_REGION });
		}
		if (process.env.CDK_DEFAULT_ACCOUNT) {
			entries.push({
				label: "Account",
				value: `***${process.env.CDK_DEFAULT_ACCOUNT.slice(-4)}`,
			});
		}

		entries.push({ label: "Root Path", value: rootPath });

		for (const ws of effectiveConfig.stacks.frontend.staticWebsites) {
			entries.push({
				label: ws.name,
				value: resolveFullPath(rootPath, ws.projectPath),
			});
		}

		logTable(entries);

		logInfo("🎯 Requested stacks:");

		const app = new App();
		const envFromCli: Environment = {
			account: process.env.CDK_DEFAULT_ACCOUNT,
			region: process.env.CDK_DEFAULT_REGION,
		};

		const stacks: Stack[] = [];

		const websiteBootstrap =
			effectiveConfig.stacks.githubOidcRoles?.websiteDeployment;
		const websiteStackOptions = () =>
			websiteBootstrap
				? {
						synthesizer: new DefaultStackSynthesizer({
							qualifier: websiteBootstrap.qualifier,
						}),
						permissionsBoundaryName: websiteBootstrap.lambdaBoundaryName,
					}
				: {};
		const websiteStackNames: string[] = [];
		const websiteBucketNames: string[] = [];
		const websiteRecordNames: string[] = [];
		const websiteCertificateIds: string[] = [
			effectiveConfig.domain.certificateId,
		];

		for (const websiteConfig of effectiveConfig.stacks.frontend
			.staticWebsites) {
			const distFolderPath = resolveFullPath(
				rootPath,
				websiteConfig.projectPath,
			);

			const stack = new StaticWebsiteStack(app, {
				env: envFromCli,
				name: websiteConfig.name,
				domains: [
					{
						subdomain: websiteConfig.subdomain,
						domainName: effectiveConfig.domain.name,
						certificateId: effectiveConfig.domain.certificateId,
						hostedZoneId: effectiveConfig.domain.hostedZoneId,
					},
				],
				distFolderPath,
				adoptionStatsFolderPath: resolveFullPath(
					rootPath,
					ADOPTION_STATS_PUBLISH_PATH,
				),
				envName: effectiveConfig.environment,
				githubRepo: effectiveConfig.repoName,
				stackName: `${effectiveConfig.repoName}-${websiteConfig.name}`,
				...websiteStackOptions(),
			});

			const websiteDomain = (
				websiteConfig.subdomain
					? `${websiteConfig.subdomain}.${effectiveConfig.domain.name}`
					: effectiveConfig.domain.name
			).toLowerCase();
			websiteStackNames.push(
				`${effectiveConfig.repoName}-${websiteConfig.name}`,
			);
			websiteBucketNames.push(websiteDomain, `${websiteDomain}-logs`);
			websiteRecordNames.push(websiteDomain);
			stacks.push(stack);
		}

		const { publicFiles } = effectiveConfig.stacks;
		if (publicFiles) {
			stacks.push(
				new PublicFilesStack(app, {
					env: envFromCli,
					name: publicFiles.name,
					subdomain: publicFiles.subdomain,
					certificateId: publicFiles.certificateId,
					domainName: effectiveConfig.domain.name,
					hostedZoneId: effectiveConfig.domain.hostedZoneId,
					envName: effectiveConfig.environment,
					githubRepo: effectiveConfig.repoName,
					stackName: `${effectiveConfig.repoName}-${publicFiles.name}`,
					...websiteStackOptions(),
				}),
			);
			websiteStackNames.push(`${effectiveConfig.repoName}-${publicFiles.name}`);
			const filesDomain =
				`${publicFiles.subdomain}.${effectiveConfig.domain.name}`.toLowerCase();
			websiteBucketNames.push(filesDomain);
			websiteRecordNames.push(filesDomain);
			websiteCertificateIds.push(publicFiles.certificateId);
		}

		const { githubOidcRoles } = effectiveConfig.stacks;
		if (githubOidcRoles) {
			stacks.push(
				new GitHubOidcRolesStack(app, {
					env: envFromCli,
					name: githubOidcRoles.name,
					githubOwner: githubOidcRoles.githubOwner,
					githubRepo: effectiveConfig.repoName,
					mainBranch: effectiveConfig.branch,
					deployEnvironment: githubOidcRoles.deployEnvironment,
					testParameters: githubOidcRoles.testParameters,
					websiteDeployment: {
						...githubOidcRoles.websiteDeployment,
						stackNames: websiteStackNames,
						bucketNames: websiteBucketNames,
						hostedZoneId: effectiveConfig.domain.hostedZoneId,
						recordNames: websiteRecordNames,
						certificateIds: [...new Set(websiteCertificateIds)],
					},
					envName: effectiveConfig.environment,
					stackName: `${effectiveConfig.repoName}-${githubOidcRoles.name}`,
				}),
			);
		}

		return stacks;
	} catch (error) {
		if (error instanceof Error) {
			logError(error);
		}
		throw error;
	}
}

if (!process.env.VITEST) {
	deploy();
}
