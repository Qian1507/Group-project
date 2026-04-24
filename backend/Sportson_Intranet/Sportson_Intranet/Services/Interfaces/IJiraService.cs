namespace Sportson_Intranet.Services.Interfaces;

public interface IJiraService
{
    Task<string> GetIssuesAsync(string externalId);
    Task CreateIssueAsync(string externalId, string title, string description, string department);
}
