using Amazon.S3;
using Amazon.S3.Model;
using Envilder.AdoptionStats.Domain;
using Envilder.AdoptionStats.Infrastructure.Storage;
using NSubstitute;

namespace Envilder.AdoptionStats.Tests.Infrastructure;

public class S3AdoptionReportStoreTests
{
    [Fact]
    public async Task Should_PublishJsonForWebsite_When_ReportIsSaved()
    {
        // Arrange
        var s3 = Substitute.For<IAmazonS3>();
        var sut = new S3AdoptionReportStore(s3, "website", "data/adoption.json");
        var report = AdoptionReport.From(
        [
            AdoptionReading.Available(AdoptionMetric.GitHubStars, 139),
            AdoptionReading.Available(AdoptionMetric.NpmLastMonth, 6620),
            AdoptionReading.Unavailable(AdoptionMetric.PyPiLastMonth, "timeout"),
            AdoptionReading.Available(AdoptionMetric.NuGetLastMonth, 4802),
        ]);

        // Act
        await sut.SaveAsync(report, TestContext.Current.CancellationToken);

        // Assert
        await s3.Received(1).PutObjectAsync(
            Arg.Is<PutObjectRequest>(request =>
                request.BucketName == "website"
                && request.Key == "data/adoption.json"
                && request.ContentType == "application/json"
                && request.Headers.CacheControl == "public, max-age=3600"
                && request.ContentBody == """{"githubStars":139,"npmLastMonth":6620,"nugetLastMonth":4802}"""),
            Arg.Any<CancellationToken>());
    }
}
