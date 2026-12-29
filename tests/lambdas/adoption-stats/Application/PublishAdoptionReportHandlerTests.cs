using Envilder.AdoptionStats.Application;
using Envilder.AdoptionStats.Domain;
using Envilder.AdoptionStats.Domain.Ports;
using NSubstitute;
using NSubstitute.ExceptionExtensions;

namespace Envilder.AdoptionStats.Tests.Application;

public class PublishAdoptionReportHandlerTests
{
    private readonly IAdoptionSource _stars = CreateSource(AdoptionMetric.GitHubStars);
    private readonly IAdoptionSource _npm = CreateSource(AdoptionMetric.NpmLastMonth);
    private readonly IAdoptionReportStore _store = Substitute.For<IAdoptionReportStore>();
    private readonly PublishAdoptionReportHandler _sut;

    public PublishAdoptionReportHandlerTests()
    {
        _sut = new([_stars, _npm], _store);
    }

    [Fact]
    public async Task Should_SaveEveryFigure_When_AllSourcesRespond()
    {
        // Arrange
        _stars.ReadAsync(Arg.Any<CancellationToken>()).Returns(139);
        _npm.ReadAsync(Arg.Any<CancellationToken>()).Returns(6620);

        // Act
        var actual = await _sut.HandleAsync(TestContext.Current.CancellationToken);

        // Assert
        actual.Figures.Should().Equal(new Dictionary<AdoptionMetric, long>
        {
            [AdoptionMetric.GitHubStars] = 139,
            [AdoptionMetric.NpmLastMonth] = 6620,
        });
        await _store.Received(1).SaveAsync(actual, Arg.Any<CancellationToken>());
    }

    [Fact]
    public async Task Should_SaveRemainingFigures_When_OneSourceFails()
    {
        // Arrange
        _stars.ReadAsync(Arg.Any<CancellationToken>()).ThrowsAsync(new HttpRequestException("403"));
        _npm.ReadAsync(Arg.Any<CancellationToken>()).Returns(6620);

        // Act
        var actual = await _sut.HandleAsync(TestContext.Current.CancellationToken);

        // Assert
        actual.Figures.Keys.Should().Equal(AdoptionMetric.NpmLastMonth);
        actual.Unavailable.Should().Equal(
            AdoptionReading.Unavailable(AdoptionMetric.GitHubStars, "403"));
        await _store.Received(1).SaveAsync(actual, Arg.Any<CancellationToken>());
    }

    [Fact]
    public async Task Should_KeepPreviousReport_When_EverySourceFails()
    {
        // Arrange
        _stars.ReadAsync(Arg.Any<CancellationToken>()).ThrowsAsync(new HttpRequestException("403"));
        _npm.ReadAsync(Arg.Any<CancellationToken>()).ThrowsAsync(new TaskCanceledException("timeout"));

        // Act
        var act = () => _sut.HandleAsync(TestContext.Current.CancellationToken);

        // Assert
        await act.Should().ThrowAsync<NoAdoptionDataException>();
        await _store.DidNotReceive().SaveAsync(Arg.Any<AdoptionReport>(), Arg.Any<CancellationToken>());
    }

    [Fact]
    public async Task Should_StopWithoutSaving_When_RunIsCancelled()
    {
        // Arrange
        var cancelled = new CancellationToken(canceled: true);
        _stars.ReadAsync(Arg.Any<CancellationToken>()).ThrowsAsync(new OperationCanceledException());
        _npm.ReadAsync(Arg.Any<CancellationToken>()).Returns(6620);

        // Act
        var act = () => _sut.HandleAsync(cancelled);

        // Assert
        await act.Should().ThrowAsync<OperationCanceledException>();
        await _store.DidNotReceive().SaveAsync(Arg.Any<AdoptionReport>(), Arg.Any<CancellationToken>());
    }

    private static IAdoptionSource CreateSource(AdoptionMetric metric)
    {
        var source = Substitute.For<IAdoptionSource>();
        source.Metric.Returns(metric);

        return source;
    }
}
