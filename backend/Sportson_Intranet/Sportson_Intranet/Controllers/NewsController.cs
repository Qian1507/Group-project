using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using Sportson_Intranet.Services;
using Sportson_Intranet.Services.Interfaces;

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
            try
            {
                var result = await _newsService.GetNewsAsync(page, pageSize, department);

                return Ok(result);
            }
            catch
            {
                return StatusCode(503, "Ett oförväntat fel inträffade.");
            }
            
        }

        [HttpGet("departments")]
        public async Task<IActionResult> GetDepartments()
        {
            try
            {
                var departments = await _newsService.GetDepartmentsAsync();
                return Ok(departments);
            }
            catch
            {
                return StatusCode(503, "Ett oförväntat fel inträffade.");
            }
            
        }

    }
}
