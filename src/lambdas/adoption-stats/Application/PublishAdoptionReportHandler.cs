using Envilder.AdoptionStats.Domain;
using Envilder.AdoptionStats.Domain.Ports;

namespace Envilder.AdoptionStats.Application;

public sealed class PublishAdoptionReportHandler(
    IReadOnlyCollection<IAdoptionSource> sources,
    IAdoptionReportStore store)
{
    public async Task<AdoptionReport> HandleAsync(CancellationToken cancellationToken)
    {
        var readings = await Task.WhenAll(
            sources.Select(source => ReadAsync(source, cancellationToken)));
        var report = AdoptionReport.From(readings);
        await store.SaveAsync(report, cancellationToken);

        return report;
    }

    // One failing source must not hide the figures of the others
    private static async Task<AdoptionReading> ReadAsync(
        IAdoptionSource source,
        CancellationToken cancellationToken)
    {
        try
        {
            var figure = await source.ReadAsync(cancellationToken);

            return AdoptionReading.Available(source.Metric, figure);
        }
        catch (Exception exception) when (!cancellationToken.IsCancellationRequested)
        {
            return AdoptionReading.Unavailable(source.Metric, exception.Message);
        }
    }
}
