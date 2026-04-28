using System.Net;
using System.Text.Json;
using FluentAssertions;
using MongoDB.Bson;
using Sportson_Intranet.Tests.Infrastructure;

namespace Sportson_Intranet.Tests.Integration;

public class ManualsEndpointsTests
{
    [Fact]
    public async Task GetPdfList_ShouldReturnManualMetadata()
    {
        await using var factory = new TestApplicationFactory();
        using var client = factory.CreateClient();

        var response = await client.GetAsync("/api/manuals");

        response.StatusCode.Should().Be(HttpStatusCode.OK);
        using var document = JsonDocument.Parse(await response.Content.ReadAsStringAsync());
        var manual = document.RootElement.EnumerateArray().Should().ContainSingle().Subject;
        manual.GetProperty("name").GetString().Should().Be("Monark Manual");
        manual.GetProperty("brand").GetString().Should().Be("Monark");
        manual.GetProperty("url").GetString().Should().Be("Monark.pdf");
    }

    [Fact]
    public async Task GetPdfByBrand_ShouldReturnNotFound_WhenManualIsMissing()
    {
        await using var factory = new TestApplicationFactory();
        factory.ManualService.Manual = null;
        using var client = factory.CreateClient();

        var response = await client.GetAsync("/api/manuals/missing.pdf");

        response.StatusCode.Should().Be(HttpStatusCode.NotFound);
    }

    [Fact]
    public async Task GetPdfByBrand_ShouldReturnNotFound_WhenFileIsMissing()
    {
        await using var factory = new TestApplicationFactory();
        factory.ManualService.Manual = TestData.Manual("manual-1", "Missing", "Missing Manual", "missing-test-file.pdf");
        using var client = factory.CreateClient();

        var response = await client.GetAsync("/api/manuals/missing-test-file.pdf");

        response.StatusCode.Should().Be(HttpStatusCode.NotFound);
    }

    [Fact]
    public async Task GetPdfByBrand_ShouldReturnPdf_WhenFileExists()
    {
        await using var factory = new TestApplicationFactory();
        using var client = factory.CreateClient();

        var response = await client.GetAsync("/api/manuals/Monark.pdf");

        response.StatusCode.Should().Be(HttpStatusCode.OK);
        response.Content.Headers.ContentType!.MediaType.Should().Be("application/pdf");
        response.Content.Headers.ContentDisposition!.FileName.Should().Be("Monark.pdf");
        var bytes = await response.Content.ReadAsByteArrayAsync();
        bytes.Should().NotBeEmpty();
    }
}
