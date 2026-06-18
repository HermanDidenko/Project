using BookLibrary.Models;
using BookLibrary.Models.DTOs;

namespace BookLibrary.Core.Interfaces
{
    public interface IBookRepository : IRepository<Book>
    {
        Task<PagedResult<BookDto>> GetAllBooksWithPaginationAsync(
            BookQueryParameters query,
            int userId,
            string role = "reader");

        Task<Book?> GetByIdWithPublisherAsync(int id);
        Task<bool> ExistsByTitleAndAuthorAsync(string title, string author);
        Task<Book?> FindByTitleAndAuthorAsync(string title, string author);
    }
}
