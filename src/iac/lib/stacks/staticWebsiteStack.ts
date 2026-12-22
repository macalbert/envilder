import { join } from "node:path";
import { CfnOutput, Duration, RemovalPolicy } from "aws-cdk-lib";
import {
	Certificate,
	type ICertificate,
} from "aws-cdk-lib/aws-certificatemanager";
import {
	Distribution,
	type ErrorResponse,
	FunctionCode,
	FunctionEventType,
	Function as LambdaFunction,
	HeadersFrameOption,
	HeadersReferrerPolicy,
	HttpVersion,
	OriginAccessIdentity,
	ResponseHeadersPolicy,
	ViewerProtocolPolicy,
} from "aws-cdk-lib/aws-cloudfront";
import { S3BucketOrigin } from "aws-cdk-lib/aws-cloudfront-origins";
import {
	Architecture,
	Code,
	Function as BackendFunction,
	LoggingFormat,
	Runtime,
} from "aws-cdk-lib/aws-lambda";
import { ARecord, HostedZone, RecordTarget } from "aws-cdk-lib/aws-route53";
import { CloudFrontTarget } from "aws-cdk-lib/aws-route53-targets";
import {
	BlockPublicAccess,
	Bucket,
	BucketAccessControl,
	BucketEncryption,
	HttpMethods,
} from "aws-cdk-lib/aws-s3";
import { BucketDeployment, Source } from "aws-cdk-lib/aws-s3-deployment";
import { Schedule, ScheduleExpression } from "aws-cdk-lib/aws-scheduler";
import { LambdaInvoke } from "aws-cdk-lib/aws-scheduler-targets";
import type { Construct } from "constructs";
import {
	CustomStack,
	type CustomStackProps,
	type DomainConfig,
} from "./customStack";

/** The website reads it as /data/adoption.json. */
const ADOPTION_STATS_KEY = "data/adoption.json";

/** Fixed name of the function and its schedule: the deploy policies allow only it. */
export const adoptionStatsName = (stackName: string): string =>
	`${stackName}-AdoptionStats`;

export interface StaticWebsiteStackProps extends CustomStackProps {
	domains: DomainConfig[];
	distFolderPath: string;
	/** Published .NET Lambda that refreshes the adoption numbers. */
	adoptionStatsFolderPath: string;
}

export class StaticWebsiteStack extends CustomStack {
	constructor(scope: Construct, props: StaticWebsiteStackProps) {
		super(scope, props);

		if (!props.domains || props.domains.length === 0) {
			throw new Error("At least one domain configuration is required");
		}

		const primaryDomain = props.domains[0];
		const primaryFullDomainName =
			primaryDomain.subdomain && primaryDomain.subdomain.length > 0
				? [primaryDomain.subdomain, primaryDomain.domainName]
						.join(".")
						.toLowerCase()
				: primaryDomain.domainName.toLowerCase();

		const allDomainNames = props.domains.map((domain) =>
			domain.subdomain && domain.subdomain.length > 0
				? `${domain.subdomain}.${domain.domainName}`.toLowerCase()
				: domain.domainName.toLowerCase(),
		);

		const certificateMap = new Map<string, ICertificate>();
		for (const domain of props.domains) {
			if (!certificateMap.has(domain.certificateId)) {
				const certificateArn = `arn:aws:acm:us-east-1:${props.env?.account}:certificate/${domain.certificateId}`;
				certificateMap.set(
					domain.certificateId,
					Certificate.fromCertificateArn(
						this,
						`certificate-${domain.certificateId}`,
						certificateArn,
					),
				);
			}
		}

		const primaryCertificate = certificateMap.get(primaryDomain.certificateId);
		if (!primaryCertificate) {
			throw new Error(
				`Certificate not found for ${primaryDomain.certificateId}`,
			);
		}

		const loggingBucket = new Bucket(this, "logging-bucket", {
			accessControl: BucketAccessControl.LOG_DELIVERY_WRITE,
			publicReadAccess: false,
			versioned: false,
			removalPolicy: RemovalPolicy.DESTROY,
			bucketName: `${primaryFullDomainName}-logs`,
			autoDeleteObjects: true,
			blockPublicAccess: BlockPublicAccess.BLOCK_ALL,
			encryption: BucketEncryption.S3_MANAGED,
			enforceSSL: true,
			lifecycleRules: [
				{
					id: "DeleteOldLogs",
					expiration: Duration.days(90),
					enabled: true,
				},
			],
		});

		const bucketWebsite = new Bucket(this, "static-website-bucket", {
			accessControl: BucketAccessControl.PRIVATE,
			publicReadAccess: false,
			versioned: false,
			removalPolicy: RemovalPolicy.DESTROY,
			bucketName: primaryFullDomainName,
			autoDeleteObjects: true,
			blockPublicAccess: BlockPublicAccess.BLOCK_ALL,
			encryption: BucketEncryption.S3_MANAGED,
			cors: [
				{
					allowedMethods: [HttpMethods.GET, HttpMethods.HEAD],
					allowedOrigins: ["*"],
					allowedHeaders: ["*"],
				},
			],
			enforceSSL: true,
			serverAccessLogsBucket: loggingBucket,
			serverAccessLogsPrefix: "s3-access-logs/",
		});

		const originAccessIdentity = new OriginAccessIdentity(
			this,
			"originAccessIdentity",
			{
				comment: `Setup access from CloudFront to the bucket ${primaryFullDomainName} (read)`,
			},
		);

		bucketWebsite.grantRead(originAccessIdentity);

		const errorResponses: ErrorResponse[] = [];

		const errorResponse403: ErrorResponse = {
			httpStatus: 403,
			responseHttpStatus: 404,
			responsePagePath: "/404.html",
			ttl: Duration.minutes(5),
		};

		const errorResponse404: ErrorResponse = {
			httpStatus: 404,
			responseHttpStatus: 404,
			responsePagePath: "/404.html",
			ttl: Duration.minutes(5),
		};

		errorResponses.push(errorResponse403, errorResponse404);

		const securityHeadersBehavior = {
			contentTypeOptions: {
				override: true,
			},
			frameOptions: {
				frameOption: HeadersFrameOption.DENY,
				override: true,
			},
			referrerPolicy: {
				referrerPolicy: HeadersReferrerPolicy.STRICT_ORIGIN_WHEN_CROSS_ORIGIN,
				override: true,
			},
			strictTransportSecurity: {
				accessControlMaxAge: Duration.days(365),
				includeSubdomains: true,
				override: true,
			},
		};
		const defaultResponseHeadersPolicy = new ResponseHeadersPolicy(
			this,
			"default-response-headers-policy",
			{
				securityHeadersBehavior,
				customHeadersBehavior: {
					customHeaders: [
						{
							header: "Cache-Control",
							value: "public, max-age=0, s-maxage=300, must-revalidate",
							override: true,
						},
					],
				},
			},
		);
		const assetResponseHeadersPolicy = new ResponseHeadersPolicy(
			this,
			"asset-response-headers-policy",
			{
				securityHeadersBehavior,
				customHeadersBehavior: {
					customHeaders: [
						{
							header: "Cache-Control",
							value: "public, max-age=31536000, immutable",
							override: true,
						},
					],
				},
			},
		);
		const staticWebsiteOrigin = S3BucketOrigin.withOriginAccessIdentity(
			bucketWebsite,
			{
				originAccessIdentity: originAccessIdentity,
			},
		);

		const distribution = new Distribution(this, "distribution", {
			domainNames: allDomainNames,
			defaultBehavior: {
				origin: staticWebsiteOrigin,
				viewerProtocolPolicy: ViewerProtocolPolicy.REDIRECT_TO_HTTPS,
				responseHeadersPolicy: defaultResponseHeadersPolicy,
				functionAssociations: [
					{
						eventType: FunctionEventType.VIEWER_REQUEST,
						function: new LambdaFunction(
							this,
							`${primaryFullDomainName}-url-rewrite`.toLowerCase(),
							{
								code: FunctionCode.fromFile({
									filePath: join(__dirname, "cloudfront-url-rewrite.js"),
								}),
							},
						),
					},
				],
			},
			additionalBehaviors: {
				"_assets/*": {
					origin: staticWebsiteOrigin,
					viewerProtocolPolicy: ViewerProtocolPolicy.REDIRECT_TO_HTTPS,
					responseHeadersPolicy: assetResponseHeadersPolicy,
				},
			},
			defaultRootObject: "index.html",
			certificate: primaryCertificate,
			errorResponses: errorResponses,
			enableLogging: true,
			logBucket: loggingBucket,
			logFilePrefix: "cloudfront-logs/",
			httpVersion: HttpVersion.HTTP2_AND_3,
		});

		new BucketDeployment(this, "deploy-static-website", {
			sources: [Source.asset(props.distFolderPath)],
			destinationBucket: bucketWebsite,
			distribution,
			distributionPaths: ["/*"],
			// Written by the Lambda below: a deploy must not prune it
			exclude: [ADOPTION_STATS_KEY],
		});

		this.addDailyAdoptionStats(bucketWebsite, props.adoptionStatsFolderPath);

		const aliasRecords: ARecord[] = [];
		for (const [index, domainConfig] of props.domains.entries()) {
			const fullDomainName =
				domainConfig.subdomain && domainConfig.subdomain.length > 0
					? `${domainConfig.subdomain}.${domainConfig.domainName}`.toLowerCase()
					: domainConfig.domainName.toLowerCase();

			const zoneLogicalId =
				index === 0
					? "publicHostedZone-0"
					: `hostedZone-${fullDomainName.replace(/[.-]/g, "")}`;

			const zoneFromAttributes = HostedZone.fromHostedZoneAttributes(
				this,
				zoneLogicalId,
				{
					zoneName: domainConfig.domainName,
					hostedZoneId: domainConfig.hostedZoneId,
				},
			);

			const recordLogicalId =
				index === 0
					? "webDomainRecord-0"
					: `webDomainRecord-${fullDomainName.replace(/[.-]/g, "")}`;

			const aliasRecord = new ARecord(this, recordLogicalId, {
				zone: zoneFromAttributes,
				recordName: fullDomainName,
				target: RecordTarget.fromAlias(new CloudFrontTarget(distribution)),
			});

			aliasRecords.push(aliasRecord);
		}

		new CfnOutput(this, "CloudFrontDistributionDomainName", {
			value: distribution.distributionDomainName,
			description: "CloudFront distribution domain",
			exportName: `${this.getCloudFormationRepoName()}-${props.envName}-CdnDomainName`,
		});

		new CfnOutput(this, "DnsRecordName", {
			value: aliasRecords[0].domainName || allDomainNames[0],
			description: "The DNS record name (primary)",
			exportName: `${this.getCloudFormationRepoName()}-${props.envName}-AliasRecord`,
		});
	}

	/** Private Lambda (no URL): only its daily schedule can invoke it. */
	private addDailyAdoptionStats(bucket: Bucket, codePath: string): void {
		const adoptionStats = new BackendFunction(this, "AdoptionStats", {
			functionName: adoptionStatsName(this.stackName),
			description: "Refreshes the adoption numbers shown on the home page",
			code: Code.fromAsset(codePath),
			handler: "bootstrap",
			// Lambda has no managed .NET 11 runtime: the code brings its own
			runtime: Runtime.PROVIDED_AL2023,
			architecture: Architecture.ARM_64,
			memorySize: 256,
			timeout: Duration.seconds(30),
			loggingFormat: LoggingFormat.JSON,
			environment: {
				STATS_BUCKET_NAME: bucket.bucketName,
				STATS_OBJECT_KEY: ADOPTION_STATS_KEY,
			},
		});
		bucket.grantPut(adoptionStats, ADOPTION_STATS_KEY);

		new Schedule(this, "AdoptionStatsSchedule", {
			scheduleName: adoptionStatsName(this.stackName),
			description: "Refreshes the home page adoption numbers once a day",
			schedule: ScheduleExpression.rate(Duration.days(1)),
			target: new LambdaInvoke(adoptionStats, { retryAttempts: 2 }),
		});
	}
}
