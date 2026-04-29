using System.Net;
using System.Net.Http.Json;
using System.Text.Json;
using FluentAssertions;
using Sportson_Intranet.Tests.Infrastructure;

namespace Sportson_Intranet.Tests.Integration;

public class LoginEndpointsTests
{
    [Fact]
    public async Task Post_ShouldReturnSuccessAndAuthCookie_WhenCredentialsAreValid()
    {
        await using var factory = new TestApplicationFactory();
        using var client = factory.CreateClient();

        var response = await client.PostAsJsonAsync("/api/login", new
        {
            email = "employee@sportson.se",
            password = "password"
        });

        response.StatusCode.Should().Be(HttpStatusCode.OK);
        using var document = JsonDocument.Parse(await response.Content.ReadAsStringAsync());
        document.RootElement.GetProperty("success").GetBoolean().Should().BeTrue();
        factory.LoginService.LastEmail.Should().Be("employee@sportson.se");
        factory.LoginService.LastPassword.Should().Be("password");
        factory.JwtService.LastUser.Should().NotBeNull();
        factory.JwtService.LastUser!["email"].AsString.Should().Be("employee@sportson.se");
        var authCookie = response.Headers.GetValues("Set-Cookie")
            .Should()
            .ContainSingle(cookie => cookie.StartsWith("auth_token=test-jwt-token"))
            .Subject;

        var normalizedCookie = authCookie.ToLowerInvariant();
        normalizedCookie.Should().Contain("httponly");
        normalizedCookie.Should().Contain("samesite=strict");
        normalizedCookie.Should().Contain("expires=");
    }

    [Fact]
    public async Task Post_ShouldReturnFailureWithoutAuthCookie_WhenCredentialsAreInvalid()
    {
        await using var factory = new TestApplicationFactory();
        factory.LoginService.User = null;
        using var client = factory.CreateClient();

        var response = await client.PostAsJsonAsync("/api/login", new
        {
            email = "employee@sportson.se",
            password = "wrong"
        });

        response.StatusCode.Should().Be(HttpStatusCode.OK);
        using var document = JsonDocument.Parse(await response.Content.ReadAsStringAsync());
        document.RootElement.GetProperty("success").GetBoolean().Should().BeFalse();
        factory.LoginService.LastEmail.Should().Be("employee@sportson.se");
        factory.LoginService.LastPassword.Should().Be("wrong");
        factory.JwtService.LastUser.Should().BeNull();
        response.Headers.TryGetValues("Set-Cookie", out _).Should().BeFalse();
    }

    [Fact]
    public async Task Post_ShouldReturnServerError_WhenLoginServiceFails()
    {
        await using var factory = new TestApplicationFactory();
        factory.LoginService.ExceptionToThrow = new InvalidOperationException("database unavailable");
        using var client = factory.CreateClient();

        var response = await client.PostAsJsonAsync("/api/login", new
        {
            email = "employee@sportson.se",
            password = "password"
        });

        response.StatusCode.Should().Be(HttpStatusCode.InternalServerError);
    }
}
