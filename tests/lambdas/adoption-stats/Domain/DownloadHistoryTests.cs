using Envilder.AdoptionStats.Domain;

namespace Envilder.AdoptionStats.Tests.Domain;

public class DownloadHistoryTests
{
    private static readonly DateOnly Monday = new(2026, 12, 21);

    [Fact]
    public void Should_ReturnDownloadsOfLastFourWeeks_When_HistoryIsCumulative()
    {
        // Arrange
        var sut = new DownloadHistory(
        [
            new(new DateOnly(2026, 11, 16), 7475),
            new(new DateOnly(2026, 11, 23), 9453),
            new(new DateOnly(2026, 12, 14), 12660),
        ]);

        // Act
        var actual = sut.DownloadsInLastMonth(Monday);

        // Assert
        actual.Should().Be(5185);
    }

    [Fact]
    public void Should_IgnoreWeekInProgress_When_SnapshotsAreUnordered()
    {
        // Arrange
        var sut = new DownloadHistory(
        [
            new(new DateOnly(2026, 12, 21), 14255),
            new(new DateOnly(2026, 12, 14), 12660),
            new(new DateOnly(2026, 11, 16), 7475),
            new(new DateOnly(2026, 11, 23), 9453),
        ]);

        // Act
        var actual = sut.DownloadsInLastMonth(Monday);

        // Assert
        actual.Should().Be(5185);
    }

    [Fact]
    public void Should_Fail_When_HistoryIsEmpty()
    {
        // Arrange
        var sut = new DownloadHistory([]);

        // Act
        var act = () => sut.DownloadsInLastMonth(Monday);

        // Assert
        act.Should().Throw<IncompleteDownloadHistoryException>();
    }

    [Fact]
    public void Should_Fail_When_SnapshotFourWeeksEarlierIsMissing()
    {
        // Arrange
        var sut = new DownloadHistory(
        [
            new(new DateOnly(2026, 11, 23), 9453),
            new(new DateOnly(2026, 12, 14), 12660),
        ]);

        // Act
        var act = () => sut.DownloadsInLastMonth(Monday);

        // Assert
        act.Should().Throw<IncompleteDownloadHistoryException>().WithMessage("*2026-11-16*");
    }
}
