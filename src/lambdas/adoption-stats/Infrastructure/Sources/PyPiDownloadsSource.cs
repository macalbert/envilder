using System.Text.Json.Serialization;
using Envilder.AdoptionStats.Domain;
using Envilder.AdoptionStats.Domain.Ports;

namespace Envilder.AdoptionStats.Infrastructure.Sources;

internal sealed class PyPiDownloadsSource(HttpClient http) : IAdoptionSource
{
    public AdoptionMetric Metric => AdoptionMetric.PyPiLastMonth;

    public async Task<long> ReadAsync(CancellationToken cancellationToken)
    {
        var recent = await http.GetAsync<Recent>(
            "https://pypistats.org/api/packages/envilder/recent",
            cancellationToken);

        return recent.Data.LastMonth;
    }

    private sealed record Recent
    {
        public required Downloads Data { get; init; }
    }

    private sealed record Downloads
    {
        [JsonPropertyName("last_month")]
        public required long LastMonth { get; init; }
    }
}
