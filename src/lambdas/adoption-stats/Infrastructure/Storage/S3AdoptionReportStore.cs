using System.Text.Json;
using Amazon.S3;
using Amazon.S3.Model;
using Envilder.AdoptionStats.Domain;
using Envilder.AdoptionStats.Domain.Ports;

namespace Envilder.AdoptionStats.Infrastructure.Storage;

/// <summary>Publishes the report as the JSON file that the website reads.</summary>
public sealed class S3AdoptionReportStore(IAmazonS3 s3, string bucketName, string objectKey)
    : IAdoptionReportStore
{
    public async Task SaveAsync(AdoptionReport report, CancellationToken cancellationToken)
    {
        var figures = report.Figures.ToDictionary(
            figure => ToJsonKey(figure.Key),
            figure => figure.Value);
        var request = new PutObjectRequest
        {
            BucketName = bucketName,
            Key = objectKey,
            ContentBody = JsonSerializer.Serialize(figures),
            ContentType = "application/json",
        };

        // CloudFront would otherwise keep it for its 24 hour default
        request.Headers.CacheControl = "public, max-age=3600";
        await s3.PutObjectAsync(request, cancellationToken);
    }

    // The website reads these names
    private static string ToJsonKey(AdoptionMetric metric) => metric switch
    {
        AdoptionMetric.GitHubStars => "githubStars",
        AdoptionMetric.NpmLastMonth => "npmLastMonth",
        AdoptionMetric.PyPiLastMonth => "pypiLastMonth",
        AdoptionMetric.NuGetLastMonth => "nugetLastMonth",
        _ => throw new ArgumentOutOfRangeException(nameof(metric), metric, null),
    };
}
