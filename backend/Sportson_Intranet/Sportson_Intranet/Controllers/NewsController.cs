using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Sportson_Intranet.Services;
using Sportson_Intranet.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;

namespace Sportson_Intranet.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize(Roles = "employee")]
    public class NewsController : ControllerBase
    {
        private readonly INewsService _newsService;

        public NewsController(INewsService newsService)
        {
            _newsService = newsService;
        }

        [HttpGet]
        public async Task<IActionResult> Get([FromQuery] int page = 1, [FromQuery] int pageSize = 5, [FromQuery] string? department = null)
        {
            var result = await _newsService.GetNewsAsync(page, pageSize, department);

            return Ok(result);
        }

        [HttpGet("departments")]
        public async Task<IActionResult> GetDepartments()
        {
            var departments = await _newsService.GetDepartmentsAsync();
            return Ok(departments);
        }

    }
}
