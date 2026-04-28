using System.Net;
using System.Net.Http.Json;
using System.Text.Json;
using FluentAssertions;
using Sportson_Intranet.Services;
using Sportson_Intranet.Tests.Infrastructure;

namespace Sportson_Intranet.Tests.Integration;

public class SupportEndpointsTests
{
    [Fact]
    public async Task GetIssues_ShouldReturnUnauthorized_WhenUserIdClaimIsMissing()
    {
        await using var factory = new TestApplicationFactory();
        using var client = factory.CreateClient();
        using var request = new HttpRequestMessage(HttpMethod.Get, "/api/support/issues")
            .WithoutUserIdClaim();

        var response = await client.SendAsync(request);

        response.StatusCode.Should().Be(HttpStatusCode.Unauthorized);
    }

    [Fact]
    public async Task GetIssues_ShouldReturnJiraJson_WhenUserIsAuthenticated()
    {
        await using var factory = new TestApplicationFactory();
        factory.JiraService.IssuesJson = "{\"issues\":[{\"key\":\"KAN-1\"}]}";
        using var client = factory.CreateClient();
        using var request = new HttpRequestMessage(HttpMethod.Get, "/api/support/issues")
            .WithEmployeeUser();

        var response = await client.SendAsync(request);

        response.StatusCode.Should().Be(HttpStatusCode.OK);
        response.Content.Headers.ContentType!.MediaType.Should().Be("application/json");
        using var document = JsonDocument.Parse(await response.Content.ReadAsStringAsync());
        document.RootElement.GetProperty("issues")[0].GetProperty("key").GetString().Should().Be("KAN-1");
    }

    [Fact]
    public async Task GetIssues_ShouldMapJiraFailureStatus()
    {
        await using var factory = new TestApplicationFactory();
        factory.JiraService.GetExceptionToThrow = new JiraServiceException(503, "jira unavailable");
        using var client = factory.CreateClient();
        using var request = new HttpRequestMessage(HttpMethod.Get, "/api/support/issues")
            .WithEmployeeUser();

        var response = await client.SendAsync(request);

        response.StatusCode.Should().Be(HttpStatusCode.ServiceUnavailable);
        (await response.Content.ReadAsStringAsync()).Should().Contain("jira unavailable");
    }

    [Fact]
    public async Task AddIssue_ShouldReturnSuccess_WhenRequestIsValid()
    {
        await using var factory = new TestApplicationFactory();
        using var client = factory.CreateClient();
        using var request = new HttpRequestMessage(HttpMethod.Post, "/api/support/issues")
            .WithEmployeeUser();
        request.Content = JsonContent.Create(new
        {
            title = "Broken keyboard",
            description = "K key stuck",
            department = "IT"
        });

        var response = await client.SendAsync(request);

        response.StatusCode.Should().Be(HttpStatusCode.OK);
        using var document = JsonDocument.Parse(await response.Content.ReadAsStringAsync());
        document.RootElement.GetProperty("success").GetBoolean().Should().BeTrue();
    }

    [Fact]
    public async Task AddIssue_ShouldReturnBadRequest_WhenDepartmentIsInvalid()
    {
        await using var factory = new TestApplicationFactory();
        factory.JiraService.CreateExceptionToThrow = new ArgumentException("Invalid department.");
        using var client = factory.CreateClient();
        using var request = new HttpRequestMessage(HttpMethod.Post, "/api/support/issues")
            .WithEmployeeUser();
        request.Content = JsonContent.Create(new
        {
            title = "Broken keyboard",
            description = "K key stuck",
            department = "Unknown"
        });

        var response = await client.SendAsync(request);

        response.StatusCode.Should().Be(HttpStatusCode.BadRequest);
        (await response.Content.ReadAsStringAsync()).Should().Contain("Invalid department");
    }
}
