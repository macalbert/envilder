using System.Net.Http.Json;
using System.Text.Json;

namespace Envilder.AdoptionStats.Infrastructure.Sources;

internal static class JsonApi
{
    public static async Task<T> GetAsync<T>(
        this HttpClient http,
        string url,
        CancellationToken cancellationToken) =>
        await http.GetFromJsonAsync<T>(url, cancellationToken)
            ?? throw new JsonException($"{url} answered null");
}
