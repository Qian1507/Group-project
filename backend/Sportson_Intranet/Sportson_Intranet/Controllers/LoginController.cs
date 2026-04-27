using Microsoft.AspNetCore.Mvc;
using Sportson_Intranet.Models;
using Sportson_Intranet.Services.Interfaces;

namespace Sportson_Intranet.Controllers;

[Route("api/[controller]")]
[ApiController]
public class LoginController : ControllerBase
{
    private readonly ILoginService _loginService;
    private readonly IJwtService _jwtService;

    public LoginController(ILoginService loginService, IJwtService jwtService)
    {
        _loginService = loginService;
        _jwtService = jwtService;
    }

    [HttpPost]
    public async Task<IActionResult> Post([FromBody] LoginRequest req)
    {
        try
        {
            var user = await _loginService.LoginAsync(req.Email, req.Password);

            if (user == null)
                return Ok(new { success = false });

            var token = _jwtService.GenerateToken(user);

            Response.Cookies.Append("auth_token", token, new CookieOptions
            {
                HttpOnly = true,
                Secure = false,
                SameSite = SameSiteMode.Strict,
                Expires = DateTimeOffset.UtcNow.AddHours(1),
                Path = "/"
            });

            return Ok(new
            {
                success = true,
                role = user["type_of_user"].AsString
            });
        }
        catch (Exception ex)
        {
            Console.WriteLine(ex.Message);
            return StatusCode(500);
        }
    }

    [HttpPost("logout")]
    public IActionResult Logout()
    {
        Response.Cookies.Delete("auth_token", new CookieOptions
        {
            HttpOnly = true,
            Secure = false,
            SameSite = SameSiteMode.Strict,
            Path = "/"
        });

        return Ok(new { success = true });
    }
}