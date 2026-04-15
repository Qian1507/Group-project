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
        public async Task<IActionResult> Get()
        {
            var news = await _newsService.GetNewsAsync(1,5);
            
            if (news == null || news.Count == 0)
            {
                return NotFound("News not found");
            } 
            
            return Ok(news);
        }

    }
}
