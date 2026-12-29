namespace Envilder.AdoptionStats.Domain;

public sealed class IncompleteDownloadHistoryException(string message) : Exception(message);
