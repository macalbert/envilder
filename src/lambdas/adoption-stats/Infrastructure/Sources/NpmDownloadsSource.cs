using Envilder.AdoptionStats.Domain;
using Envilder.AdoptionStats.Domain.Ports;

namespace Envilder.AdoptionStats.Infrastructure.Sources;

internal sealed class NpmDownloadsSource(HttpClient http) : IAdoptionSource
{
    public AdoptionMetric Metric => AdoptionMetric.NpmLastMonth;

    public async Task<long> ReadAsync(CancellationToken cancellationToken)
    {
        var point = await http.GetAsync<Point>(
            "https://api.npmjs.org/downloads/point/last-month/envilder",
            cancellationToken);

        return point.Downloads;
    }

    private sealed record Point
    {
        public required long Downloads { get; init; }
    }
}
