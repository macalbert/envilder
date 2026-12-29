namespace Envilder.AdoptionStats.Domain;

public sealed class NoAdoptionDataException(IEnumerable<AdoptionReading> unavailable)
    : Exception($"No adoption source is available. {Describe(unavailable)}")
{
    private static string Describe(IEnumerable<AdoptionReading> unavailable) =>
        string.Join("; ", unavailable.Select(reading => $"{reading.Metric}: {reading.UnavailableReason}"));
}
