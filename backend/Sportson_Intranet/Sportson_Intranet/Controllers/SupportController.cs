using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Sportson_Intranet.Models;
using Sportson_Intranet.Services;
using Sportson_Intranet.Services.Interfaces;
using System.Security.Claims;

namespace Sportson_Intranet.Controllers;

[Route("api/[controller]")]
[ApiController]
[Authorize(Roles = "employee,partner")]
public class SupportController : ControllerBase
{
    private readonly IJiraService _jiraService;

    public SupportController(IJiraService jiraService)
    {
        _jiraService = jiraService;
    }

    [HttpGet("issues")]
    public async Task<IActionResult> GetJiraIssues()
    {
        var externalId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;

        if (string.IsNullOrWhiteSpace(externalId))
        {
            return Unauthorized("No user id claim found.");
        }

        try
        {
            var content = await _jiraService.GetIssuesAsync(externalId);
            return Content(content, "application/json");
        }
        catch (JiraServiceException ex)
        {
            return StatusCode(ex.StatusCode, ex.Message);
        }
        catch (InvalidOperationException ex)
        {
            return StatusCode(500, ex.Message);
        }
    }

    [HttpPost("issues")]
    public async Task<IActionResult> AddJiraIssue([FromBody] CreateIssueRequest req)
    {
        var externalId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;

        if (string.IsNullOrWhiteSpace(externalId))
        {
            return Unauthorized("No user id claim found.");
        }

        try
        {
            await _jiraService.CreateIssueAsync(
                externalId,
                req.Title,
                req.Description,
                req.Department);

            return Ok(new { success = true });
        }
        catch (JiraServiceException ex)
        {
            return StatusCode(ex.StatusCode, ex.Message);
        }
        catch (InvalidOperationException ex)
        {
            return StatusCode(500, ex.Message);
        }
        catch (ArgumentException ex)
        {
            return BadRequest(ex.Message);
        }
    }
}