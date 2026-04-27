using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace Sportson_Intranet.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class MeController : ControllerBase
    {
        [Authorize]
        [HttpGet]
        public IActionResult GetMe()
        {
            var role = User.FindFirst(ClaimTypes.Role)?.Value;

            return Ok(new
            {
                user = User.Identity?.Name,
                role = role,
                isLoggedIn = true
            });
        }
    }
}