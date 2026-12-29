namespace Envilder.AdoptionStats.Domain;

/// <summary>
/// The adoption figures worth publishing. A figure is never made up: a metric
/// without one is left out, and a report without any figure cannot exist.
/// </summary>
public sealed class AdoptionReport
{
    private AdoptionReport(
        IReadOnlyDictionary<AdoptionMetric, long> figures,
        IReadOnlyList<AdoptionReading> unavailable)
    {
        Figures = figures;
        Unavailable = unavailable;
    }

    public IReadOnlyDictionary<AdoptionMetric, long> Figures { get; }

    public IReadOnlyList<AdoptionReading> Unavailable { get; }

    public static AdoptionReport From(IReadOnlyCollection<AdoptionReading> readings)
    {
        var figures = new Dictionary<AdoptionMetric, long>();
        var unavailable = new List<AdoptionReading>();

        foreach (var reading in readings)
        {
            if (reading.Figure is { } figure)
            {
                figures.Add(reading.Metric, figure);
            }
            else
            {
                unavailable.Add(reading);
            }
        }

        if (figures.Count == 0)
        {
            throw new NoAdoptionDataException(unavailable);
        }

        return new(figures, unavailable);
    }
}
