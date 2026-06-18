using BookLibrary.Models;

namespace BookLibrary.Services.Interfaces;

public interface IJwtService
{
    string GenerateToken(User user);
}
