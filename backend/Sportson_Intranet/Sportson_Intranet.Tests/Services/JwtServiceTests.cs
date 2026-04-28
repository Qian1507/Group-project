using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using FluentAssertions;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;
using MongoDB.Bson;
using Sportson_Intranet.Services;

namespace Sportson_Intranet.Tests.Services;

public class JwtServiceTests
{
    [Fact]
    public void GenerateToken_ShouldIncludeExpectedClaimsAndMetadata()
    {
        var configuration = BuildJwtConfiguration(expiryMinutes: "120");
        var sut = new JwtService(configuration);
        var user = new BsonDocument
        {
            { "_id", ObjectId.GenerateNewId() },
            { "email", "employee@sportson.se" }
        };

        var token = sut.GenerateToken(user);
        var jwt = new JwtSecurityTokenHandler().ReadJwtToken(token);

        jwt.Issuer.Should().Be("sportson-backend");
        jwt.Audiences.Should().ContainSingle().Which.Should().Be("sportson-frontend");
        jwt.Claims.Should().Contain(c => c.Type == ClaimTypes.Email && c.Value == "employee@sportson.se");
        jwt.Claims.Should().Contain(c => c.Type == ClaimTypes.Role && c.Value == "employee");
        jwt.Claims.Should().Contain(c => c.Type == ClaimTypes.NameIdentifier && c.Value == user["_id"].ToString());
    }

    [Fact]
    public void GenerateToken_ShouldUseConfiguredExpiryMinutes()
    {
        var configuration = BuildJwtConfiguration(expiryMinutes: "90");
        var sut = new JwtService(configuration);
        var user = new BsonDocument
        {
            { "_id", ObjectId.GenerateNewId() },
            { "email", "employee@sportson.se" }
        };
        var before = DateTime.UtcNow;

        var token = sut.GenerateToken(user);
        var jwt = new JwtSecurityTokenHandler().ReadJwtToken(token);
        var after = DateTime.UtcNow;

        jwt.ValidTo.Should().BeOnOrAfter(before.AddMinutes(89));
        jwt.ValidTo.Should().BeOnOrBefore(after.AddMinutes(91));
    }

    [Fact]
    public void GenerateToken_ShouldPassSignatureValidation()
    {
        var configuration = BuildJwtConfiguration(expiryMinutes: "60");
        var sut = new JwtService(configuration);
        var user = new BsonDocument
        {
            { "_id", ObjectId.GenerateNewId() },
            { "email", "employee@sportson.se" }
        };
        var handler = new JwtSecurityTokenHandler();

        var token = sut.GenerateToken(user);
        var principal = handler.ValidateToken(token, new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,
            ValidIssuer = "sportson-backend",
            ValidAudience = "sportson-frontend",
            IssuerSigningKey = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes("super-secret-key-for-unit-tests-123456"))
        }, out var validatedToken);

        validatedToken.Should().BeOfType<JwtSecurityToken>();
        principal.Claims.Should().Contain(c => c.Type == ClaimTypes.Email && c.Value == "employee@sportson.se");
        principal.Claims.Should().Contain(c => c.Type == ClaimTypes.Role && c.Value == "employee");
        principal.Claims.Should().Contain(c => c.Type == ClaimTypes.NameIdentifier && c.Value == user["_id"].ToString());
    }

    private static IConfiguration BuildJwtConfiguration(string expiryMinutes)
    {
        return new ConfigurationBuilder()
            .AddInMemoryCollection(new Dictionary<string, string?>
            {
                ["Jwt:Key"] = "super-secret-key-for-unit-tests-123456",
                ["Jwt:Issuer"] = "sportson-backend",
                ["Jwt:Audience"] = "sportson-frontend",
                ["Jwt:ExpiryMinutes"] = expiryMinutes
            })
            .Build();
    }
}
