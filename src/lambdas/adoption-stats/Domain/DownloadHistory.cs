namespace Envilder.AdoptionStats.Domain;

/// <summary>All-time downloads as they stood on one week.</summary>
public sealed record DownloadSnapshot(DateOnly Week, long Total);

/// <summary>Weekly snapshots of an all-time download count.</summary>
public sealed class DownloadHistory(IReadOnlyCollection<DownloadSnapshot> snapshots)
{
    private const int DaysInFourWeeks = 28;

    /// <summary>The latest total minus the total of four weeks earlier.</summary>
    public long DownloadsInLastMonth()
    {
        var latest = snapshots.MaxBy(snapshot => snapshot.Week)
            ?? throw new IncompleteDownloadHistoryException("The download history is empty");
        var baselineWeek = latest.Week.AddDays(-DaysInFourWeeks);
        var baseline = snapshots.FirstOrDefault(snapshot => snapshot.Week == baselineWeek)
            ?? throw new IncompleteDownloadHistoryException(
                $"The download history has no snapshot for {baselineWeek:yyyy-MM-dd}");

        return latest.Total - baseline.Total;
    }
}
