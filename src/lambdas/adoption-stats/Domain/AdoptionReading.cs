namespace Envilder.AdoptionStats.Domain;

/// <summary>What one source answered: a figure, or why there is none.</summary>
public sealed record AdoptionReading
{
    private AdoptionReading(AdoptionMetric metric, long? figure, string? unavailableReason)
    {
        Metric = metric;
        Figure = figure;
        UnavailableReason = unavailableReason;
    }

    public AdoptionMetric Metric { get; }

    public long? Figure { get; }

    public string? UnavailableReason { get; }

    public static AdoptionReading Available(AdoptionMetric metric, long figure)
    {
        ArgumentOutOfRangeException.ThrowIfNegative(figure);

        return new(metric, figure, null);
    }

    public static AdoptionReading Unavailable(AdoptionMetric metric, string reason) =>
        new(metric, null, reason);
}
