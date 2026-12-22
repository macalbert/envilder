using Envilder.AdoptionStats.Domain;

namespace Envilder.AdoptionStats.Tests.Domain;

public class AdoptionReportTests
{
    [Fact]
    public void Should_LeaveOutUnavailableMetrics_When_SomeSourcesFail()
    {
        // Arrange
        var failed = AdoptionReading.Unavailable(AdoptionMetric.GitHubStars, "rate limited");

        // Act
        var actual = AdoptionReport.From(
            [failed, AdoptionReading.Available(AdoptionMetric.NpmLastMonth, 6620)]);

        // Assert
        actual.Figures.Should().Equal(
            new Dictionary<AdoptionMetric, long> { [AdoptionMetric.NpmLastMonth] = 6620 });
        actual.Unavailable.Should().Equal(failed);
    }

    [Fact]
    public void Should_Fail_When_NoSourceIsAvailable()
    {
        // Arrange
        var failed = AdoptionReading.Unavailable(AdoptionMetric.GitHubStars, "rate limited");

        // Act
        var act = () => AdoptionReport.From([failed]);

        // Assert
        act.Should().Throw<NoAdoptionDataException>().WithMessage("*GitHubStars: rate limited*");
    }

    [Fact]
    public void Should_RejectFigure_When_ItIsNegative()
    {
        // Act
        var act = () => AdoptionReading.Available(AdoptionMetric.NuGetLastMonth, -1);

        // Assert
        act.Should().Throw<ArgumentOutOfRangeException>();
    }
}
