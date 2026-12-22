using System.Net;
using System.Text.Json;
using Envilder.AdoptionStats.Domain;
using Envilder.AdoptionStats.Domain.Ports;
using Envilder.AdoptionStats.Infrastructure.Sources;
using NSubstitute;
using WireMock.RequestBuilders;
using WireMock.ResponseBuilders;
using WireMock.Server;

namespace Envilder.AdoptionStats.Tests.Infrastructure;

public sealed class AdoptionSourcesTests : IDisposable
{
    private readonly WireMockServer _registries = WireMockServer.Start();
    private readonly HttpClient _http;

    public AdoptionSourcesTests()
    {
        _http = new HttpClient(new RegistryRedirectHandler(_registries.Url!));
    }

    public static TheoryData<AdoptionMetric, string, string, long> Payloads => new()
    {
        {
            AdoptionMetric.GitHubStars,
            """{"stargazers_count":139,"forks":3}""",
            "/api.github.com/repos/macalbert/envilder",
            139
        },
        {
            AdoptionMetric.NpmLastMonth,
            """{"downloads":6620,"package":"envilder"}""",
            "/api.npmjs.org/downloads/point/last-month/envilder",
            6620
        },
        {
            AdoptionMetric.PyPiLastMonth,
            """{"data":{"last_day":10,"last_month":1533}}""",
            "/pypistats.org/api/packages/envilder/recent",
            1533
        },
        {
            AdoptionMetric.NuGetLastMonth,
            """
            {"downloads":[
              {"count":null,"week":"2026-11-09T00:00:00Z"},
              {"count":7475,"week":"2026-11-16T00:00:00Z"},
              {"count":12660,"week":"2026-12-14T00:00:00Z"},
              {"count":14255,"week":"2026-12-21T00:00:00Z"}
            ]}
            """,
            "/nugettrends.com/api/package/history/Envilder",
            5185
        },
    };

    [Theory]
    [MemberData(nameof(Payloads))]
    public async Task Should_ReadFigure_When_RegistryResponds(
        AdoptionMetric metric,
        string json,
        string path,
        long expected)
    {
        // Arrange
        RespondWith(json, path: path);
        var sut = CreateSource(metric);

        // Act
        var actual = await sut.ReadAsync(TestContext.Current.CancellationToken);

        // Assert
        actual.Should().Be(expected);
    }

    [Theory]
    [InlineData(AdoptionMetric.GitHubStars)]
    [InlineData(AdoptionMetric.NpmLastMonth)]
    [InlineData(AdoptionMetric.PyPiLastMonth)]
    [InlineData(AdoptionMetric.NuGetLastMonth)]
    public async Task Should_Fail_When_PayloadIsUnexpected(AdoptionMetric metric)
    {
        // Arrange
        RespondWith("""{"error":"nope"}""");
        var sut = CreateSource(metric);

        // Act
        var act = () => sut.ReadAsync(TestContext.Current.CancellationToken);

        // Assert
        await act.Should().ThrowAsync<JsonException>();
    }

    [Fact]
    public async Task Should_Fail_When_RegistryRespondsWithError()
    {
        // Arrange
        RespondWith("{}", HttpStatusCode.Forbidden);
        var sut = CreateSource(AdoptionMetric.GitHubStars);

        // Act
        var act = () => sut.ReadAsync(TestContext.Current.CancellationToken);

        // Assert
        await act.Should().ThrowAsync<HttpRequestException>();
    }

    [Fact]
    public async Task Should_AskForTwoMonths_When_NuGetHistoryIsRead()
    {
        // Arrange
        RespondWith("{}");
        var sut = CreateSource(AdoptionMetric.NuGetLastMonth);

        // Act
        var act = () => sut.ReadAsync(TestContext.Current.CancellationToken);

        // Assert
        await act.Should().ThrowAsync<JsonException>();
        _registries.LogEntries.Should().ContainSingle()
            .Which.RequestMessage!.Url.Should().EndWith("/Envilder?months=2");
    }

    public void Dispose()
    {
        _http.Dispose();
        _registries.Dispose();
    }

    private void RespondWith(string json, HttpStatusCode status = HttpStatusCode.OK, string path = "/*") =>
        _registries
            .Given(Request.Create().WithPath(path).UsingGet())
            .RespondWith(Response.Create()
                .WithStatusCode(status)
                .WithHeader("Content-Type", "application/json")
                .WithBody(json));

    private IAdoptionSource CreateSource(AdoptionMetric metric)
    {
        var clock = Substitute.For<TimeProvider>();
        clock.GetUtcNow().Returns(new DateTimeOffset(2026, 12, 22, 6, 0, 0, TimeSpan.Zero));

        return AdoptionSources.CreateAll(_http, clock).Single(source => source.Metric == metric);
    }
}
