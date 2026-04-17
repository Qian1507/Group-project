using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using MongoDB.Bson;
using MongoDB.Driver;
using Sportson_Intranet.Models;
using Sportson_Intranet.Services;
using Sportson_Intranet.Services.Interfaces;
using System.Text.Json.Serialization;

namespace Sportson_Intranet.Controllers;

[Route("api/[controller]")]
[ApiController]

    public class ManualsController : ControllerBase
    {
    private readonly ManualService _manualService;
    private IWebHostEnvironment _env;

    public ManualsController(ManualService manualService, IWebHostEnvironment env)
    {
        _manualService = manualService;
        _env = env;
    }

    [HttpGet]
    public async Task<IActionResult> GetPdfList()
    {
        var pdfs = await _manualService.GetAllAsync();

        var result = pdfs.Select(doc => new
        {
            Id = doc["_id"].ToString(),
            Name = doc.Contains("name") ? doc["name"].AsString : null,
            Brand = doc.Contains("brand") ? doc["brand"].AsString : null,
            Url = doc.Contains("brand") ? doc["url"].AsString : null,
        });

        return Ok(result);
    }
    [HttpGet("{url}")] 
    public async Task<IActionResult> GetPdfByBrand(string url)
    {
        if (string.IsNullOrEmpty(url))
            return BadRequest("Brand is required");

        var manual = await _manualService.GetOneAsync(url);
        Console.WriteLine(manual.ToJson());

        if (manual == null || string.IsNullOrEmpty(manual["url"].AsString))
            return NotFound();

        //var filePath = Path.Combine(
        //    Directory.GetCurrentDirectory(),
        //    "Assets",
        //    "Manuals",
        //    manual["brand"].AsString
        //);

        var basePath = Path.GetFullPath(Path.Combine(AppContext.BaseDirectory, "..", "..", ".."));

        var filePath = Path.Combine(basePath, "Assets", "Manuals", manual["url"].AsString);

        

        if (!System.IO.File.Exists(filePath))
            return NotFound();

        var bytes = await System.IO.File.ReadAllBytesAsync(filePath);

        return File(bytes, "application/pdf", manual["url"].AsString);
    }
    //[HttpGet("{fileName}")]
    //public IActionResult GetPdf(string fileName)
    //{
    //    var filePath = Path.Combine(_env.ContentRootPath, "Assets", "Manuals", fileName);

    //    if (!System.IO.File.Exists(filePath))
    //        return NotFound();

    //    var bytes = System.IO.File.ReadAllBytes(filePath);
    //    return File(bytes, "application/pdf", fileName);
    //}
}

        
    

