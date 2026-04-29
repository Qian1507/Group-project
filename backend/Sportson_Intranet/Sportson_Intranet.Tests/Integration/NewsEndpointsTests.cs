using System.Net;
using System.Text.Json;
using FluentAssertions;
using Sportson_Intranet.Tests.Infrastructure;

namespace Sportson_Intranet.Tests.Integration;

public class NewsEndpointsTests
{
    [Fact]
    public async Task GetNews_ShouldReturnPagedPayload()
    {
        await using var factory = new TestApplicationFactory();
        using var client = factory.CreateClient();

        var response = await client.GetAsync("/api/news?page=2&pageSize=2&department=IT");

        response.StatusCode.Should().Be(HttpStatusCode.OK);
        factory.NewsService.LastPage.Should().Be(2);
        factory.NewsService.LastPageSize.Should().Be(2);
        factory.NewsService.LastDepartment.Should().Be("IT");
        using var document = JsonDocument.Parse(await response.Content.ReadAsStringAsync());
        document.RootElement.GetProperty("page").GetInt32().Should().Be(2);
        document.RootElement.GetProperty("pageSize").GetInt32().Should().Be(2);
        document.RootElement.GetProperty("totalCount").GetInt64().Should().Be(1);
        document.RootElement.GetProperty("totalPages").GetInt32().Should().Be(1);
        document.RootElement.GetProperty("items").GetArrayLength().Should().Be(1);
        var item = document.RootElement.GetProperty("items")[0];
        item.GetProperty("id").GetString().Should().NotBeNullOrWhiteSpace();
        item.GetProperty("title").GetString().Should().Be("Smoke test news");
        item.GetProperty("content").GetString().Should().Be("Smoke test content");
        item.GetProperty("author").GetString().Should().Be("integration-test");
        item.GetProperty("department").GetString().Should().Be("IT");
        item.GetProperty("date").ValueKind.Should().Be(JsonValueKind.String);
        item.GetProperty("isRead").GetBoolean().Should().BeFalse();
    }

    [Fact]
    public async Task GetDepartments_ShouldReturnDepartmentList()
    {
        await using var factory = new TestApplicationFactory();
        using var client = factory.CreateClient();

        var response = await client.GetAsync("/api/news/departments");

        response.StatusCode.Should().Be(HttpStatusCode.OK);
        using var document = JsonDocument.Parse(await response.Content.ReadAsStringAsync());
        document.RootElement.ValueKind.Should().Be(JsonValueKind.Array);
        var departments = document.RootElement.EnumerateArray()
            .Select(item => item.GetString())
            .ToList();
        departments.Should().BeEquivalentTo(factory.NewsService.Departments);
    }
}
