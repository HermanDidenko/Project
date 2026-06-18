using BookLibrary.Models;

namespace BookLibrary.Core.Interfaces
{
    public interface IPublisherRepository : IRepository<Publisher>
    {
        Task<Publisher?> GetByNameAsync(string name);
    }
}
