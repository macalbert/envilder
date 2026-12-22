using Envilder.AdoptionStats.Domain;
using Envilder.AdoptionStats.Domain.Ports;

namespace Envilder.AdoptionStats.Infrastructure.Sources;

/// <summary>
/// NuGet only publishes all-time totals. NuGet Trends keeps a weekly snapshot
/// of them.
/// </summary>
internal sealed class NuGetTrendsSource(HttpClient http) : IAdoptionSource
{
    public AdoptionMetric Metric => AdoptionMetric.NuGetLastMonth;

    public async Task<long> ReadAsync(CancellationToken cancellationToken)
    {
        var history = await http.GetAsync<History>(
            "https://nugettrends.com/api/package/history/Envilder?months=2",
            cancellationToken);
        var snapshots = history.Downloads
            .Where(week => week.Count is not null)
            .Select(week => new DownloadSnapshot(
                DateOnly.FromDateTime(week.Week.UtcDateTime),
                week.Count!.Value))
            .ToList();

        return new DownloadHistory(snapshots).DownloadsInLastMonth();
    }

    private sealed record History
    {
        public required IReadOnlyList<WeeklyCount> Downloads { get; init; }
    }

    private sealed record WeeklyCount
    {
        public required DateTimeOffset Week { get; init; }

        public required long? Count { get; init; }
    }
}
