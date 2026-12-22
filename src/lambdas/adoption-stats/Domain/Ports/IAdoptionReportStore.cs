namespace Envilder.AdoptionStats.Domain.Ports;

public interface IAdoptionReportStore
{
    Task SaveAsync(AdoptionReport report, CancellationToken cancellationToken);
}
