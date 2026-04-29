using System.Net;
using System.Net.Http;
using System.Text;
using System.Text.Json;
using FluentAssertions;
using Microsoft.Extensions.Configuration;
using Moq;
using Sportson_Intranet.Services;

namespace Sportson_Intranet.Tests.Services;

public class JiraServiceTests
{
    [Fact]
    public async Task GetIssuesAsync_ShouldThrow_WhenExternalIdIsEmpty()
    {
        var sut = CreateSut(new StubHttpMessageHandler(_ => new HttpResponseMessage(HttpStatusCode.OK)));

        var act = async () => await sut.GetIssuesAsync(string.Empty);

        await act.Should().ThrowAsync<ArgumentException>()
            .WithMessage("*External id is required*");
    }

    [Fact]
    public async Task GetIssuesAsync_ShouldThrow_WhenConfigIsMissing()
    {
        var configuration = new ConfigurationBuilder().Build();
        var factory = new Mock<IHttpClientFactory>();
        var sut = new JiraService(factory.Object, configuration);

        var act = async () => await sut.GetIssuesAsync("EXT-100");

        await act.Should().ThrowAsync<InvalidOperationException>()
            .WithMessage("*Missing Jira configuration*");
    }

    [Fact]
    public async Task GetIssuesAsync_ShouldReturnResponseBody_WhenRequestSucceeds()
    {
        var returnedBody = "{\"issues\":[]}";
        var handler = new StubHttpMessageHandler(_ =>
            new HttpResponseMessage(HttpStatusCode.OK)
            {
                Content = new StringContent(returnedBody, Encoding.UTF8, "application/json")
            });
        var sut = CreateSut(handler);

        var result = await sut.GetIssuesAsync("EXT-100");

        result.Should().Be(returnedBody);
        handler.LastRequest.Should().NotBeNull();
        handler.LastRequest!.Method.Should().Be(HttpMethod.Get);
        handler.LastRequest!.RequestUri!.Host.Should().Be("jira.sportson.se");
        handler.LastRequest!.RequestUri!.AbsolutePath.Should().Be("/rest/api/3/search/jql");

        var decodedQuery = Uri.UnescapeDataString(handler.LastRequest!.RequestUri!.Query);
        decodedQuery.Should().Contain("jql=cf[10071] = \"EXT-100\"");
        decodedQuery.Should().Contain("fields=key,summary,status,customfield_10042,description,customfield_10001");
    }

    [Fact]
    public async Task CreateIssueAsync_ShouldThrow_WhenDepartmentIsInvalid()
    {
        var sut = CreateSut(new StubHttpMessageHandler(_ => new HttpResponseMessage(HttpStatusCode.OK)));

        var act = async () => await sut.CreateIssueAsync("EXT-100", "Printer issue", "Cannot print", "Unknown");

        await act.Should().ThrowAsync<ArgumentException>()
            .WithMessage("*Invalid department*");
    }

    [Fact]
    public async Task CreateIssueAsync_ShouldThrowJiraServiceException_OnApiFailure()
    {
        var handler = new StubHttpMessageHandler(_ =>
            new HttpResponseMessage(HttpStatusCode.BadRequest)
            {
                Content = new StringContent("{\"error\":\"bad request\"}", Encoding.UTF8, "application/json")
            });
        var sut = CreateSut(handler);

        var act = async () => await sut.CreateIssueAsync("EXT-100", "Broken keyboard", "K key stuck", "IT");

        var ex = await act.Should().ThrowAsync<JiraServiceException>();
        ex.Which.StatusCode.Should().Be(400);
        ex.Which.Message.Should().Contain("bad request");
    }

    [Fact]
    public async Task CreateIssueAsync_ShouldSendExpectedRequest_WhenRequestSucceeds()
    {
        var handler = new StubHttpMessageHandler(_ => new HttpResponseMessage(HttpStatusCode.Created));
        var sut = CreateSut(handler);

        await sut.CreateIssueAsync("EXT-100", "Broken keyboard", "K key stuck", "IT");

        handler.LastRequest.Should().NotBeNull();
        handler.LastRequest!.Method.Should().Be(HttpMethod.Post);
        handler.LastRequest!.RequestUri!.Host.Should().Be("jira.sportson.se");
        handler.LastRequest!.RequestUri!.AbsolutePath.Should().Be("/rest/api/3/issue");
        handler.LastRequest!.Headers.Authorization.Should().NotBeNull();
        handler.LastRequest!.Headers.Authorization!.Scheme.Should().Be("Basic");
        handler.LastRequest!.Headers.Authorization!.Parameter.Should().Be(
            Convert.ToBase64String(Encoding.ASCII.GetBytes("api-user@sportson.se:token-123")));

        handler.LastRequestBody.Should().NotBeNullOrWhiteSpace();
        using var document = JsonDocument.Parse(handler.LastRequestBody!);
        var fields = document.RootElement.GetProperty("fields");
        fields.GetProperty("summary").GetString().Should().Be("Broken keyboard");
        fields.GetProperty("customfield_10071").GetString().Should().Be("EXT-100");
        fields.GetProperty("customfield_10001").GetString().Should().Be("e803c58d-a80c-4174-a915-076896d3f59f");
        fields.GetProperty("description")
            .GetProperty("content")[0]
            .GetProperty("content")[0]
            .GetProperty("text")
            .GetString()
            .Should().Be("K key stuck");
    }

    [Theory]
    [InlineData("IT", "e803c58d-a80c-4174-a915-076896d3f59f")]
    [InlineData("Inköp", "728c7740-fa66-4e9e-a121-3520492e3070")]
    [InlineData("Marknad", "12db9282-9ca0-447f-8d4d-8da0e9546df5")]
    public async Task CreateIssueAsync_ShouldMapSupportedDepartments(string department, string expectedJiraValue)
    {
        var handler = new StubHttpMessageHandler(_ => new HttpResponseMessage(HttpStatusCode.Created));
        var sut = CreateSut(handler);

        await sut.CreateIssueAsync("EXT-100", "Broken keyboard", "K key stuck", department);

        handler.LastRequestBody.Should().NotBeNullOrWhiteSpace();
        using var document = JsonDocument.Parse(handler.LastRequestBody!);
        document.RootElement
            .GetProperty("fields")
            .GetProperty("customfield_10001")
            .GetString()
            .Should()
            .Be(expectedJiraValue);
    }

    private static JiraService CreateSut(HttpMessageHandler handler)
    {
        var httpClient = new HttpClient(handler);
        var factory = new Mock<IHttpClientFactory>();
        factory.Setup(f => f.CreateClient(It.IsAny<string>())).Returns(httpClient);

        var configuration = new ConfigurationBuilder()
            .AddInMemoryCollection(new Dictionary<string, string?>
            {
                ["Jira:BaseUrl"] = "https://jira.sportson.se",
                ["Jira:Email"] = "api-user@sportson.se",
                ["Jira:ApiToken"] = "token-123",
                ["Jira:PostUrl"] = "/rest/api/3/issue"
            })
            .Build();

        return new JiraService(factory.Object, configuration);
    }

    private sealed class StubHttpMessageHandler : HttpMessageHandler
    {
        private readonly Func<HttpRequestMessage, HttpResponseMessage> _responder;

        public StubHttpMessageHandler(Func<HttpRequestMessage, HttpResponseMessage> responder)
        {
            _responder = responder;
        }

        public HttpRequestMessage? LastRequest { get; private set; }

        public string? LastRequestBody { get; private set; }

        protected override async Task<HttpResponseMessage> SendAsync(
            HttpRequestMessage request,
            CancellationToken cancellationToken)
        {
            LastRequest = request;
            LastRequestBody = request.Content is null
                ? null
                : await request.Content.ReadAsStringAsync(cancellationToken);

            return _responder(request);
        }
    }
}
