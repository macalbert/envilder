using Amazon.Lambda.Core;
using Amazon.Lambda.RuntimeSupport;
using Amazon.S3;
using Envilder.AdoptionStats.Application;
using Envilder.AdoptionStats.Infrastructure.Sources;
using Envilder.AdoptionStats.Infrastructure.Storage;

using var http = new HttpClient { Timeout = TimeSpan.FromSeconds(5) };
http.DefaultRequestHeaders.UserAgent.ParseAdd("envilder-adoption-stats");
using var s3 = new AmazonS3Client();

var handler = new PublishAdoptionReportHandler(
    AdoptionSources.CreateAll(http, TimeProvider.System),
    new S3AdoptionReportStore(
        s3,
        RequiredVariable("STATS_BUCKET_NAME"),
        RequiredVariable("STATS_OBJECT_KEY")));

await LambdaBootstrapBuilder.Create(PublishAsync).Build().RunAsync();

async Task PublishAsync(Stream _, ILambdaContext context)
{
    // Stop before Lambda does, so that a slow run leaves an error in the log
    using var deadline = new CancellationTokenSource(context.RemainingTime - TimeSpan.FromSeconds(1));
    var report = await handler.HandleAsync(deadline.Token);

    foreach (var reading in report.Unavailable)
    {
        context.Logger.LogWarning(
            "Adoption source {Metric} is unavailable: {Reason}",
            reading.Metric,
            reading.UnavailableReason ?? "unknown");
    }
}

static string RequiredVariable(string name) =>
    Environment.GetEnvironmentVariable(name)
        ?? throw new InvalidOperationException($"The {name} environment variable is required");
