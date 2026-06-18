using BookLibrary.Models;
using BookLibrary.Models.DTOs.Auth;
using BookLibrary.Models.DTOs;

namespace BookLibrary.Services.Interfaces
{
    public interface IUserService
    {
        Task<User> RegisterAsync(RegisterDto dto);
        Task<User?> LoginAsync(LoginDto dto);
        Task<IEnumerable<UserDto>> GetAllUsersAsync();
        Task ChangeUserRoleAsync(int userId, string newRole);
        Task DeleteUserAsync(int userId);
    }
}

