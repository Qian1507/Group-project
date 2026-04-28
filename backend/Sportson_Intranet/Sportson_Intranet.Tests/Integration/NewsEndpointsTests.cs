using System.Net;
using System.Text.Json;
using FluentAssertions;
using Sportson_Intranet.Tests.Infrastructure;

namespace Sportson_Intranet.Tests.Integration;

public class NewsEndpointsTests : IClassFixture<TestApplicationFactory>
{
    private readonly TestApplicationFactory _factory;

    public NewsEndpointsTests(TestApplicationFactory factory)
    {
        _factory = factory;
    }

    [Fact]
    public async Task GetNews_ShouldReturnPagedPayload()
    {
        using var client = _factory.CreateClient();

        var response = await client.GetAsync("/api/news?page=2&pageSize=2&department=IT");

        response.StatusCode.Should().Be(HttpStatusCode.OK);
        using var document = JsonDocument.Parse(await response.Content.ReadAsStringAsync());
        document.RootElement.GetProperty("page").GetInt32().Should().Be(2);
        document.RootElement.GetProperty("pageSize").GetInt32().Should().Be(2);
        document.RootElement.GetProperty("items").GetArrayLength().Should().Be(1);
        document.RootElement.GetProperty("items")[0].GetProperty("department").GetString().Should().Be("IT");
    }

    [Fact]
    public async Task GetDepartments_ShouldReturnDepartmentList()
    {
        using var client = _factory.CreateClient();

        var response = await client.GetAsync("/api/news/departments");

        response.StatusCode.Should().Be(HttpStatusCode.OK);
        using var document = JsonDocument.Parse(await response.Content.ReadAsStringAsync());
        document.RootElement.ValueKind.Should().Be(JsonValueKind.Array);
        document.RootElement.GetArrayLength().Should().BeGreaterThan(0);
    }
}
