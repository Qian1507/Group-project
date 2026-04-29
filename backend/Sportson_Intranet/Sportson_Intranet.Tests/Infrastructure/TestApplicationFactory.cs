using System.Security.Claims;
using System.Text.Encodings.Web;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.DependencyInjection.Extensions;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using MongoDB.Bson;
using Sportson_Intranet.Models;
using Sportson_Intranet.Models.Shared;
using Sportson_Intranet.Services;
using Sportson_Intranet.Services.Interfaces;

namespace Sportson_Intranet.Tests.Infrastructure;

public class TestApplicationFactory : WebApplicationFactory<Sportson_Intranet.Program>
{
    public FakeLoginService LoginService { get; } = new();

    public FakeJwtService JwtService { get; } = new();

    public FakeNewsService NewsService { get; } = new();

    public FakeManualService ManualService { get; } = new();

    public FakeJiraService JiraService { get; } = new();

    protected override void ConfigureWebHost(IWebHostBuilder builder)
    {
        builder.ConfigureServices(services =>
        {
            services.RemoveAll<ILoginService>();
            services.RemoveAll<IJwtService>();
            services.RemoveAll<INewsService>();
            services.RemoveAll<IManualService>();
            services.RemoveAll<IJiraService>();

            services.AddSingleton<ILoginService>(LoginService);
            services.AddSingleton<IJwtService>(JwtService);
            services.AddSingleton<INewsService>(NewsService);
            services.AddSingleton<IManualService>(ManualService);
            services.AddSingleton<IJiraService>(JiraService);

            services
                .AddAuthentication(TestAuthHandler.SchemeName)
                .AddScheme<AuthenticationSchemeOptions, TestAuthHandler>(
                    TestAuthHandler.SchemeName,
                    _ => { });
        });
    }
}

public sealed class TestAuthHandler : AuthenticationHandler<AuthenticationSchemeOptions>
{
    public const string SchemeName = "TestAuth";

    public const string UserIdHeader = "X-Test-UserId";

    public const string UnauthenticatedHeader = "X-Test-Unauthenticated";

    public TestAuthHandler(
        IOptionsMonitor<AuthenticationSchemeOptions> options,
        ILoggerFactory logger,
        UrlEncoder encoder)
        : base(options, logger, encoder)
    {
    }

    protected override Task<AuthenticateResult> HandleAuthenticateAsync()
    {
        if (Request.Headers.ContainsKey(UnauthenticatedHeader))
        {
            return Task.FromResult(AuthenticateResult.NoResult());
        }

        var claims = new List<Claim>
        {
            new(ClaimTypes.Role, "employee")
        };

        if (Request.Headers.TryGetValue(UserIdHeader, out var userId) &&
            !string.IsNullOrWhiteSpace(userId))
        {
            claims.Add(new Claim(ClaimTypes.NameIdentifier, userId.ToString()));
        }

        var identity = new ClaimsIdentity(claims, SchemeName);
        var principal = new ClaimsPrincipal(identity);
        var ticket = new AuthenticationTicket(principal, SchemeName);

        return Task.FromResult(AuthenticateResult.Success(ticket));
    }
}

public sealed class FakeLoginService : ILoginService
{
    public BsonDocument? User { get; set; } = TestData.User();

    public Exception? ExceptionToThrow { get; set; }

    public string? LastEmail { get; private set; }

    public string? LastPassword { get; private set; }

    public Task<BsonDocument> LoginAsync(string email, string password)
    {
        LastEmail = email;
        LastPassword = password;

        if (ExceptionToThrow is not null)
        {
            throw ExceptionToThrow;
        }

        return Task.FromResult(User!);
    }
}

public sealed class FakeJwtService : IJwtService
{
    public string Token { get; set; } = "test-jwt-token";

    public BsonDocument? LastUser { get; private set; }

    public string GenerateToken(BsonDocument user)
    {
        LastUser = user;
        return Token;
    }
}

public sealed class FakeNewsService : INewsService
{
    public PagedResult<NewsItem> NewsResult { get; set; } = TestData.PagedNews();

    public List<string> Departments { get; set; } = ["IT", "Marknad"];

    public int? LastPage { get; private set; }

    public int? LastPageSize { get; private set; }

    public string? LastDepartment { get; private set; }

    public Task<PagedResult<NewsItem>> GetNewsAsync(int page, int pageSize, string? department)
    {
        LastPage = page;
        LastPageSize = pageSize;
        LastDepartment = department;

        NewsResult.Page = page;
        NewsResult.PageSize = pageSize;

        foreach (var item in NewsResult.Items)
        {
            item.Department = department ?? item.Department;
        }

        return Task.FromResult(NewsResult);
    }

    public Task<List<string>> GetDepartmentsAsync()
    {
        return Task.FromResult(Departments);
    }
}

public sealed class FakeManualService : IManualService
{
    public List<BsonDocument> Manuals { get; set; } =
    [
        TestData.Manual("000000000000000000000011", "Monark", "Monark Manual", "Monark.pdf")
    ];

    public BsonDocument? Manual { get; set; } =
        TestData.Manual("000000000000000000000011", "Monark", "Monark Manual", "Monark.pdf");

    public string? LastRequestedUrl { get; private set; }

    public Task<List<BsonDocument>> GetAllAsync()
    {
        return Task.FromResult(Manuals);
    }

    public Task<BsonDocument> GetOneAsync(string url)
    {
        LastRequestedUrl = url;
        return Task.FromResult(Manual!);
    }
}

public sealed class FakeJiraService : IJiraService
{
    public string IssuesJson { get; set; } = "{\"issues\":[]}";

    public Exception? GetExceptionToThrow { get; set; }

    public Exception? CreateExceptionToThrow { get; set; }

    public string? LastGetExternalId { get; private set; }

    public string? LastCreateExternalId { get; private set; }

    public string? LastCreateTitle { get; private set; }

    public string? LastCreateDescription { get; private set; }

    public string? LastCreateDepartment { get; private set; }

    public Task<string> GetIssuesAsync(string externalId)
    {
        LastGetExternalId = externalId;

        if (GetExceptionToThrow is not null)
        {
            throw GetExceptionToThrow;
        }

        return Task.FromResult(IssuesJson);
    }

    public Task CreateIssueAsync(string externalId, string title, string description, string department)
    {
        LastCreateExternalId = externalId;
        LastCreateTitle = title;
        LastCreateDescription = description;
        LastCreateDepartment = department;

        if (CreateExceptionToThrow is not null)
        {
            throw CreateExceptionToThrow;
        }

        return Task.CompletedTask;
    }
}

public static class TestHttp
{
    public static HttpRequestMessage WithEmployeeUser(this HttpRequestMessage request, string userId = "employee-123")
    {
        request.Headers.Add(TestAuthHandler.UserIdHeader, userId);
        return request;
    }

    public static HttpRequestMessage WithoutUserIdClaim(this HttpRequestMessage request)
    {
        return request;
    }
}

public static class TestData
{
    public static BsonDocument User(string id = "000000000000000000000001", string email = "employee@sportson.se")
    {
        return new BsonDocument
        {
            { "_id", ObjectId.Parse(id) },
            { "email", email }
        };
    }

    public static BsonDocument Manual(string id, string brand, string name, string url)
    {
        return new BsonDocument
        {
            { "_id", ObjectId.Parse(id) },
            { "brand", brand },
            { "name", name },
            { "url", url }
        };
    }

    public static PagedResult<NewsItem> PagedNews()
    {
        return new PagedResult<NewsItem>
        {
            Items =
            [
                new NewsItem
                {
                    Id = "000000000000000000000001",
                    Title = "Smoke test news",
                    Content = "Smoke test content",
                    Author = "integration-test",
                    Department = "IT",
                    Date = DateTime.UtcNow,
                    IsRead = false
                }
            ],
            Page = 1,
            PageSize = 5,
            TotalCount = 1,
            TotalPages = 1,
            HasNextPage = false,
            HasPreviousPage = false
        };
    }
}
