using BookLibrary.Models;
using BookLibrary.Models.DTOs;

namespace BookLibrary.Services.Interfaces
{
    public interface IBookService
    {
        Task<PagedResult<BookDto>> GetAllBooksDtoAsync(BookQueryParameters query, int userId, string role);

        Task<Book> GetBookByIdAsync(int id, int userId);

        Task<Book> AddBookAsync(Book book, int userId);

        Task UpdateBookAsync(int id, UpdateBookDto dto, int userId, string role);

        Task DeleteBookAsync(int id, int userId, string role);

        Task<bool> ToggleFavoriteAsync(int bookId, int userId);
    }
}
