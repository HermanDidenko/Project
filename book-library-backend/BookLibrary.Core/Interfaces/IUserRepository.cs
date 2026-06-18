using BookLibrary.Models;

namespace BookLibrary.Core.Interfaces
{
    public interface IUserRepository : IRepository<User>
    {
        Task<User?> GetByUserNameAsync(string userName);
    }
}
