namespace Envilder.AdoptionStats.Domain.Ports;

public interface IAdoptionSource
{
    AdoptionMetric Metric { get; }

    /// <summary>Reads the current figure, or throws when it is unavailable.</summary>
    Task<long> ReadAsync(CancellationToken cancellationToken);
}
