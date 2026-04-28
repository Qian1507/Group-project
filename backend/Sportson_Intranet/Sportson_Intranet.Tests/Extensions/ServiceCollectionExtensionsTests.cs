using System.Text;
using FluentAssertions;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Options;
using Microsoft.IdentityModel.Tokens;
using Sportson_Intranet.Extensions;

namespace Sportson_Intranet.Tests.Extensions;

public class ServiceCollectionExtensionsTests
{
    [Fact]
    public void AddJwtAuthentication_ShouldConfigureTokenValidationParameters()
    {
        var services = new ServiceCollection();
        var configuration = BuildJwtConfiguration();

        services.AddJwtAuthentication(configuration);
        using var provider = services.BuildServiceProvider();

        var optionsMonitor = provider.GetRequiredService<IOptionsMonitor<JwtBearerOptions>>();
        var options = optionsMonitor.Get(JwtBearerDefaults.AuthenticationScheme);

        options.TokenValidationParameters.ValidateIssuer.Should().BeTrue();
        options.TokenValidationParameters.ValidateAudience.Should().BeTrue();
        options.TokenValidationParameters.ValidIssuer.Should().Be("sportson-backend");
        options.TokenValidationParameters.ValidAudience.Should().Be("sportson-frontend");
        options.TokenValidationParameters.IssuerSigningKey.Should().BeOfType<SymmetricSecurityKey>();
    }

    [Fact]
    public async Task AddJwtAuthentication_ShouldReadTokenFromAuthCookie()
    {
        var services = new ServiceCollection();
        var configuration = BuildJwtConfiguration();

        services.AddJwtAuthentication(configuration);
        using var provider = services.BuildServiceProvider();

        var options = provider.GetRequiredService<IOptionsMonitor<JwtBearerOptions>>()
            .Get(JwtBearerDefaults.AuthenticationScheme);

        var httpContext = new DefaultHttpContext();
        httpContext.Request.Headers.Cookie = "auth_token=cookie-jwt-value";
        var scheme = new AuthenticationScheme("Bearer", "Bearer", typeof(JwtBearerHandler));
        var context = new MessageReceivedContext(httpContext, scheme, options);

        await options.Events.OnMessageReceived(context);

        context.Token.Should().Be("cookie-jwt-value");
    }

    private static IConfiguration BuildJwtConfiguration()
    {
        return new ConfigurationBuilder()
            .AddInMemoryCollection(new Dictionary<string, string?>
            {
                ["Jwt:Key"] = Convert.ToBase64String(Encoding.UTF8.GetBytes("very-secret-signing-key-987654321")),
                ["Jwt:Issuer"] = "sportson-backend",
                ["Jwt:Audience"] = "sportson-frontend"
            })
            .Build();
    }
}
