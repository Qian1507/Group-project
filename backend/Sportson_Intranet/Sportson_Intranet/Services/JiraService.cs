using global::Sportson_Intranet.Services.Interfaces;
using System.Net.Http.Headers;
using System.Text;

namespace Sportson_Intranet.Services;

public class JiraService : IJiraService
{
    private readonly IHttpClientFactory _httpClientFactory;
    private readonly IConfiguration _configuration;

    public JiraService(
        IHttpClientFactory httpClientFactory,
        IConfiguration configuration)
    {
        _httpClientFactory = httpClientFactory;
        _configuration = configuration;
    }

    public async Task<string> GetIssuesAsync(string externalId)
    {
        if (string.IsNullOrWhiteSpace(externalId))
        {
            throw new ArgumentException("External id is required.", nameof(externalId));
        }

        var client = CreateConfiguredClient();

        var jql = $"cf[10071] = \"{externalId}\"";
        var fields = "key,summary,status,customfield_10042,description,customfield_10001";
        var url = $"/rest/api/3/search/jql?jql={Uri.EscapeDataString(jql)}&fields={Uri.EscapeDataString(fields)}";

        var response = await client.GetAsync(url);
        var content = await response.Content.ReadAsStringAsync();

        if (!response.IsSuccessStatusCode)
        {
            throw new JiraServiceException((int)response.StatusCode, content);
        }

        return content;
    }

    public async Task CreateIssueAsync(string externalId, string title, string description, string department)
    {
        if (string.IsNullOrWhiteSpace(externalId))
        {
            throw new ArgumentException("External id is required.", nameof(externalId));
        }

        var departmentId = MapDepartmentToJiraValue(department);

        var client = CreateConfiguredClient();

        var url = _configuration["Jira:PostUrl"];
        if (string.IsNullOrWhiteSpace(url))
        {
            throw new InvalidOperationException("Missing Jira post URL configuration.");
        }

        var body = new
        {
            fields = new
            {
                project = new { key = "KAN" },
                summary = title,
                issuetype = new { name = "Task" },
                description = new
                {
                    type = "doc",
                    version = 1,
                    content = new object[]
                    {
                        new
                        {
                            type = "paragraph",
                            content = new object[]
                            {
                                new
                                {
                                    type = "text",
                                    text = description
                                }
                            }
                        }
                    }
                },
                customfield_10071 = externalId,
                customfield_10001 = departmentId
            }
        };

        var response = await client.PostAsJsonAsync(url, body);
        var content = await response.Content.ReadAsStringAsync();

        if (!response.IsSuccessStatusCode)
        {
            throw new JiraServiceException((int)response.StatusCode, content);
        }
    }

    private string MapDepartmentToJiraValue(string department)
    {
        return department switch
        {
            "IT" => "e803c58d-a80c-4174-a915-076896d3f59f",
            "Inköp" => "728c7740-fa66-4e9e-a121-3520492e3070",
            "Marknad" => "12db9282-9ca0-447f-8d4d-8da0e9546df5",
            _ => throw new ArgumentException("Invalid department.", nameof(department))
        };
    }

    private HttpClient CreateConfiguredClient()
    {
        var baseUrl = _configuration["Jira:BaseUrl"];
        var email = _configuration["Jira:Email"];
        var apiToken = _configuration["Jira:ApiToken"];

        if (string.IsNullOrWhiteSpace(baseUrl) ||
            string.IsNullOrWhiteSpace(email) ||
            string.IsNullOrWhiteSpace(apiToken))
        {
            throw new InvalidOperationException("Missing Jira configuration.");
        }

        var client = _httpClientFactory.CreateClient();
        client.BaseAddress = new Uri(baseUrl);

        var authBytes = Encoding.ASCII.GetBytes($"{email}:{apiToken}");
        client.DefaultRequestHeaders.Authorization =
            new AuthenticationHeaderValue("Basic", Convert.ToBase64String(authBytes));

        client.DefaultRequestHeaders.Accept.Clear();
        client.DefaultRequestHeaders.Accept.Add(
            new MediaTypeWithQualityHeaderValue("application/json"));

        return client;
    }
}