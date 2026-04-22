using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Sportson_Intranet.Models;
using System.Net.Http.Headers;
using System.Security.Claims;
using System.Text;
using static System.Net.WebRequestMethods;

namespace Sportson_Intranet.Controllers;

[Route("api/[controller]")]
[ApiController]
[Authorize(Roles = "employee")]
public class SupportController : ControllerBase
{
    private readonly IHttpClientFactory _httpClientFactory;
    private readonly IConfiguration _configuration;

    public SupportController(
        IHttpClientFactory httpClientFactory,
        IConfiguration configuration,
        ILogger<SupportController> logger)
    {
        _httpClientFactory = httpClientFactory;
        _configuration = configuration;
    }

    [HttpGet("issues")]
    public async Task<IActionResult> GetJiraIssues()
    {
        var externalId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;

        if (string.IsNullOrWhiteSpace(externalId))
        {
            return Unauthorized("No user id claim found.");
        }

        var baseUrl = _configuration["Jira:BaseUrl"];
        var email = _configuration["Jira:Email"];
        var apiToken = _configuration["Jira:ApiToken"];

        if (string.IsNullOrWhiteSpace(baseUrl) ||
            string.IsNullOrWhiteSpace(email) ||
            string.IsNullOrWhiteSpace(apiToken))
        {
            return StatusCode(500, "Missing Jira configuration.");
        }

        var client = _httpClientFactory.CreateClient();
        client.BaseAddress = new Uri(baseUrl);

        var authBytes = Encoding.ASCII.GetBytes($"{email}:{apiToken}");
        client.DefaultRequestHeaders.Authorization =
            new AuthenticationHeaderValue("Basic", Convert.ToBase64String(authBytes));

        client.DefaultRequestHeaders.Accept.Clear();
        client.DefaultRequestHeaders.Accept.Add(
            new MediaTypeWithQualityHeaderValue("application/json"));

        var jql = $"cf[10071] = \"{externalId}\"";
        var fields = "key,summary,status,customfield_10042";
        var url = $"/rest/api/3/search/jql?jql={Uri.EscapeDataString(jql)}&fields={Uri.EscapeDataString(fields)}";

        var response = await client.GetAsync(url);
        var content = await response.Content.ReadAsStringAsync();

        if (!response.IsSuccessStatusCode)
        {
            return StatusCode((int)response.StatusCode, content);
        }

        return Content(content, "application/json");
    }

    [HttpPost("issues")]
    public async Task<IActionResult> AddJiraIssue([FromBody] CreateIssueRequest req)
    {
        var externalId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;

        if (string.IsNullOrWhiteSpace(externalId))
        {
            return Unauthorized("No user id claim found.");
        }

        var baseUrl = _configuration["Jira:BaseUrl"];
        var email = _configuration["Jira:Email"];
        var apiToken = _configuration["Jira:ApiToken"];

        if (string.IsNullOrWhiteSpace(baseUrl) ||
            string.IsNullOrWhiteSpace(email) ||
            string.IsNullOrWhiteSpace(apiToken))
        {
            return StatusCode(500, "Missing Jira configuration.");
        }

        var client = _httpClientFactory.CreateClient();
        client.BaseAddress = new Uri(baseUrl);

        var authBytes = Encoding.ASCII.GetBytes($"{email}:{apiToken}");
        client.DefaultRequestHeaders.Authorization =
            new AuthenticationHeaderValue("Basic", Convert.ToBase64String(authBytes));

        client.DefaultRequestHeaders.Accept.Clear();
        client.DefaultRequestHeaders.Accept.Add(
            new MediaTypeWithQualityHeaderValue("application/json"));

        //
        var url = _configuration["Jira:PostUrl"];

        var body = new
        {
            fields = new
            {
                project = new { key = "KAN" },
                summary = req.Title,//title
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
                                    text = req.Description
                                }
                            }
                        }
                    }
                },
                customfield_10071 = externalId, //user id
                customfield_10001 = "e803c58d-a80c-4174-a915-076896d3f59f" //department
            }
        };

        var response = await client.PostAsJsonAsync(url,  body);
        var content = await response.Content.ReadAsStringAsync();

        if (!response.IsSuccessStatusCode)
        {
            return StatusCode((int)response.StatusCode, content);
        }
        //

        return Ok(new { success = true });
    }
}