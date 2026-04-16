using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using MongoDB.Bson;
using MongoDB.Driver;
using Sportson_Intranet.Models;
using Sportson_Intranet.Services;
using Sportson_Intranet.Services.Interfaces;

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
            Name = doc.Contains("name") ? doc["name"].AsString : null
        });

        return Ok(result);
    }


    [HttpGet("{fileName}")]
    public IActionResult GetPdf(string fileName)
    {
        var filePath = Path.Combine(_env.ContentRootPath, "Assets", "Manuals", fileName);

        if (!System.IO.File.Exists(filePath))
            return NotFound();

        var bytes = System.IO.File.ReadAllBytes(filePath);
        return File(bytes, "application/pdf", fileName);
    }
}

        
    

