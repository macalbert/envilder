namespace Envilder.AdoptionStats.Tests.Infrastructure;

/// <summary>
/// Sends every request to the mock server, with the registry's host as the
/// first path segment.
/// </summary>
internal sealed class RegistryRedirectHandler(string serverUrl) : DelegatingHandler(new HttpClientHandler())
{
    protected override Task<HttpResponseMessage> SendAsync(
        HttpRequestMessage request,
        CancellationToken cancellationToken)
    {
        var registry = request.RequestUri!;
        request.RequestUri = new Uri($"{serverUrl}/{registry.Host}{registry.PathAndQuery}");

        return base.SendAsync(request, cancellationToken);
    }
}
