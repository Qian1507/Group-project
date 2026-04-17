using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Sportson_Intranet.Services;
using Sportson_Intranet.Services.Interfaces;

namespace Sportson_Intranet.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class NewsController : ControllerBase
    {
        private readonly INewsService _newsService;

        public NewsController(INewsService newsService)
        {
            _newsService = newsService;
        }

        [HttpGet]
        public async Task<IActionResult> Get([FromQuery] int page = 1, [FromQuery] int pageSize = 5)
        {
            var result = await _newsService.GetNewsAsync(page, pageSize);
            
            if (result.Items == null || result.Items.Count == 0)
            {
                return NotFound("News not found");
            } 
            
            return Ok(result);
        }

    }
}
