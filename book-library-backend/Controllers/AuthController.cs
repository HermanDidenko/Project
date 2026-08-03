using BookLibrary.Models.DTOs.Auth;
using BookLibrary.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace BookLibrary.Controllers
{
    [ApiController]
    [Route("api/auth")]
    public class AuthController : ControllerBase
    {
        private readonly IUserService _userService;
        private readonly IJwtService _jwtService;

        public AuthController(IUserService userService, IJwtService jwtService)
        {
            _userService = userService;
            _jwtService = jwtService;
        }

        [HttpPost("register")]
        public async Task<IActionResult> Register(RegisterDto dto)
        {
            var user = await _userService.RegisterAsync(dto);
            if (user == null)
            {
                return Unauthorized(new { message = "This username is already taken." });
            }
            var token = _jwtService.GenerateToken(user);

            return Ok(new
            {
                user.Id,
                user.UserName,
                user.Role,
                token
            });
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login(LoginDto dto)
        {
            var user = await _userService.LoginAsync(dto);
            if (user == null)
            {
                return Unauthorized(new { message = "Invalid username or password" });
            }
            var token = _jwtService.GenerateToken(user);

            return Ok(new
            {
                user.Id,
                user.UserName,
                user.Role,
                token
            });
        }
    }
}
