using Envilder.AdoptionStats.Domain.Ports;

namespace Envilder.AdoptionStats.Infrastructure.Sources;

public static class AdoptionSources
{
    public static IReadOnlyCollection<IAdoptionSource> CreateAll(HttpClient http, TimeProvider clock) =>
    [
        new GitHubStarsSource(http),
        new NpmDownloadsSource(http),
        new PyPiDownloadsSource(http),
        new NuGetTrendsSource(http, clock),
    ];
}
