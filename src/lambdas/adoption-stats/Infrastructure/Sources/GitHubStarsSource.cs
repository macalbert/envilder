using System.Text.Json.Serialization;
using Envilder.AdoptionStats.Domain;
using Envilder.AdoptionStats.Domain.Ports;

namespace Envilder.AdoptionStats.Infrastructure.Sources;

internal sealed class GitHubStarsSource(HttpClient http) : IAdoptionSource
{
    public AdoptionMetric Metric => AdoptionMetric.GitHubStars;

    public async Task<long> ReadAsync(CancellationToken cancellationToken)
    {
        var repository = await http.GetAsync<Repository>(
            "https://api.github.com/repos/macalbert/envilder",
            cancellationToken);

        return repository.Stars;
    }

    private sealed record Repository
    {
        [JsonPropertyName("stargazers_count")]
        public required long Stars { get; init; }
    }
}
