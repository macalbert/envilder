using System.Net;
using System.Text.Json;
using Envilder.AdoptionStats.Domain;
using Envilder.AdoptionStats.Domain.Ports;
using Envilder.AdoptionStats.Infrastructure.Sources;

namespace Envilder.AdoptionStats.Tests.Infrastructure;

public class AdoptionSourcesTests
{
    public static TheoryData<AdoptionMetric, string, string, long> Payloads => new()
    {
        {
            AdoptionMetric.GitHubStars,
            """{"stargazers_count":139,"forks":3}""",
            "https://api.github.com/repos/macalbert/envilder",
            139
        },
        {
            AdoptionMetric.NpmLastMonth,
            """{"downloads":6620,"package":"envilder"}""",
            "https://api.npmjs.org/downloads/point/last-month/envilder",
            6620
        },
        {
            AdoptionMetric.PyPiLastMonth,
            """{"data":{"last_day":10,"last_month":1533}}""",
            "https://pypistats.org/api/packages/envilder/recent",
            1533
        },
        {
            AdoptionMetric.NuGetLastMonth,
            """
            {"downloads":[
              {"count":9453,"week":"2026-11-23T00:00:00Z"},
              {"count":null,"week":"2026-12-14T00:00:00Z"},
              {"count":14255,"week":"2026-12-21T00:00:00Z"}
            ]}
            """,
            "https://nugettrends.com/api/package/history/Envilder?months=2",
            4802
        },
    };

    [Theory]
    [MemberData(nameof(Payloads))]
    public async Task Should_ReadFigure_When_RegistryResponds(
        AdoptionMetric metric,
        string json,
        string expectedUri,
        long expected)
    {
        // Arrange
        var http = new StubHttpMessageHandler(json);
        var sut = CreateSource(metric, http);

        // Act
        var actual = await sut.ReadAsync(TestContext.Current.CancellationToken);

        // Assert
        actual.Should().Be(expected);
        http.RequestedUri.Should().Be(expectedUri);
    }

    [Theory]
    [InlineData(AdoptionMetric.GitHubStars)]
    [InlineData(AdoptionMetric.NpmLastMonth)]
    [InlineData(AdoptionMetric.PyPiLastMonth)]
    [InlineData(AdoptionMetric.NuGetLastMonth)]
    public async Task Should_Fail_When_PayloadIsUnexpected(AdoptionMetric metric)
    {
        // Arrange
        var sut = CreateSource(metric, new StubHttpMessageHandler("""{"error":"nope"}"""));

        // Act
        var act = () => sut.ReadAsync(TestContext.Current.CancellationToken);

        // Assert
        await act.Should().ThrowAsync<JsonException>();
    }

    [Fact]
    public async Task Should_Fail_When_RegistryRespondsWithError()
    {
        // Arrange
        var sut = CreateSource(
            AdoptionMetric.GitHubStars,
            new StubHttpMessageHandler("{}", HttpStatusCode.Forbidden));

        // Act
        var act = () => sut.ReadAsync(TestContext.Current.CancellationToken);

        // Assert
        await act.Should().ThrowAsync<HttpRequestException>();
    }

    private static IAdoptionSource CreateSource(AdoptionMetric metric, HttpMessageHandler http) =>
        AdoptionSources.CreateAll(new HttpClient(http)).Single(source => source.Metric == metric);
}
