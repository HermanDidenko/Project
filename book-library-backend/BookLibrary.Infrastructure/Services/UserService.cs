using BookLibrary.Exceptions;
using BookLibrary.Models;
using BookLibrary.Models.DTOs;
using BookLibrary.Models.DTOs.Auth;
using BookLibrary.Services.Interfaces;
using BookLibrary.Core.Interfaces;
using BCrypt.Net;

namespace BookLibrary.Services
{
    public class UserService : IUserService
    {
        private readonly IUserRepository _userRepository;

        public UserService(IUserRepository userRepository)
        {
            _userRepository = userRepository;
        }

        public async Task<User> RegisterAsync(RegisterDto dto)
        {
            var existingUser = await _userRepository.GetByUserNameAsync(dto.UserName);
            if (existingUser != null)
                throw new UserAlreadyExistsException(dto.UserName);

            var user = new User
            {
                UserName = dto.UserName,
                PasswordHash = Hash(dto.Password),
                Role = "reader"
            };

            await _userRepository.AddAsync(user);
            await _userRepository.SaveChangesAsync();

            return user;
        }

        public async Task<User?> LoginAsync(LoginDto dto)
        {
            var user = await _userRepository.GetByUserNameAsync(dto.UserName);

            if (user == null)
                return null;

            try
            {
                bool isPasswordValid = BCrypt.Net.BCrypt.Verify(dto.Password, user.PasswordHash);

                if (!isPasswordValid)
                    return null;

                return user;
            }
            catch (BCrypt.Net.SaltParseException)
            {
                return null;
            }
        }

        public async Task<IEnumerable<UserDto>> GetAllUsersAsync()
        {
            var users = await _userRepository.GetAllAsync();
            return users.Select(u => new UserDto
            {
                Id = u.Id,
                UserName = u.UserName,
                Role = u.Role
            });
        }

        public async Task ChangeUserRoleAsync(int userId, string newRole)
        {
            var allowedRoles = new[] { "admin", "editor", "reader" };
            var roleToAssign = newRole.ToLower();

            if (!allowedRoles.Contains(roleToAssign))
                throw new ValidationException($"Invalid role. Allowed roles are: {string.Join(", ", allowedRoles)}");

            var user = await _userRepository.GetByIdAsync(userId);
            if (user == null)
                throw new NotFoundException("User", userId);

            user.Role = roleToAssign;
            await _userRepository.UpdateAsync(user);
            await _userRepository.SaveChangesAsync();
        }

        public async Task DeleteUserAsync(int userId)
        {
            var user = await _userRepository.GetByIdAsync(userId);
            if (user == null)
                throw new NotFoundException("User", userId);

            await _userRepository.DeleteAsync(user);
            await _userRepository.SaveChangesAsync();
        }

        private static string Hash(string value)
        {
            return BCrypt.Net.BCrypt.HashPassword(value);
        }
    }
}