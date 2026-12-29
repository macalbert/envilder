namespace Envilder.AdoptionStats.Domain;

/// <summary>Average all-time downloads over one week, which starts on that day.</summary>
public sealed record DownloadSnapshot(DateOnly Week, long Total);

/// <summary>Weekly snapshots of an all-time download count.</summary>
public sealed class DownloadHistory(IReadOnlyCollection<DownloadSnapshot> snapshots)
{
    private const int DaysInWeek = 7;
    private const int DaysInFourWeeks = 28;

    /// <summary>
    /// The last complete week minus the one four weeks earlier. The week in
    /// progress averages fewer days, so it would leave downloads out.
    /// </summary>
    public long DownloadsInLastMonth(DateOnly today)
    {
        var latest = snapshots
            .Where(snapshot => snapshot.Week.AddDays(DaysInWeek) <= today)
            .MaxBy(snapshot => snapshot.Week)
            ?? throw new IncompleteDownloadHistoryException("The download history has no complete week");
        var baselineWeek = latest.Week.AddDays(-DaysInFourWeeks);
        var baseline = snapshots.FirstOrDefault(snapshot => snapshot.Week == baselineWeek)
            ?? throw new IncompleteDownloadHistoryException(
                $"The download history has no snapshot for {baselineWeek:yyyy-MM-dd}");

        return latest.Total - baseline.Total;
    }
}
