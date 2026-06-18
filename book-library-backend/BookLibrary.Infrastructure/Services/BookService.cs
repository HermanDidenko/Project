using BookLibrary.Models;
using BookLibrary.Models.DTOs;
using BookLibrary.Exceptions;
using BookLibrary.Services.Interfaces;
using BookLibrary.Core.Interfaces;
using BookLibrary.Data;
using Microsoft.EntityFrameworkCore;

namespace BookLibrary.Services
{
    public class BookService : IBookService
    {
        private readonly IBookRepository _bookRepository;
        private readonly IUserRepository _userRepository;
        private readonly LibraryContext _context;

        public BookService(IBookRepository bookRepository, IUserRepository userRepository, LibraryContext context)
        {
            _bookRepository = bookRepository;
            _userRepository = userRepository;
            _context = context;
        }

        public async Task<PagedResult<BookDto>> GetAllBooksDtoAsync(
            BookQueryParameters query,
            int userId,
            string role = "reader")
        {
            return await _bookRepository.GetAllBooksWithPaginationAsync(query, userId, role);
        }


        public async Task<Book> GetBookByIdAsync(int id, int userId)
        {
            var book = await _bookRepository.GetByIdAsync(id);
            if (book == null)
                throw new NotFoundException("Book", id);

            return book;
        }


        public async Task<Book> AddBookAsync(Book book, int userId)
        {
            book.UserId = userId;

            // Check if book already exists by title and author
            var existingBook = await _bookRepository.FindByTitleAndAuthorAsync(book.Title, book.Author);

            Book bookToLink = existingBook ?? book;

            if (existingBook == null)
            {
                await _bookRepository.AddAsync(book);
                await _bookRepository.SaveChangesAsync();
            }

            // Link the book to the user's shelf if not already linked
            var userBookExists = await _context.UserBooks.AnyAsync(ub => ub.BookId == bookToLink.Id && ub.UserId == userId);
            if (!userBookExists)
            {
                _context.UserBooks.Add(new UserBook { BookId = bookToLink.Id, UserId = userId, AddedAt = DateTime.UtcNow });
                await _context.SaveChangesAsync();
            }

            return bookToLink;
        }

        public async Task UpdateBookAsync(
            int id,
            UpdateBookDto dto,
            int userId,
            string role)
        {
            ValidateEditorOrAdmin(role);

            var book = await _bookRepository.GetByIdAsync(id);
            if (book == null)
                throw new NotFoundException("Book", id);

            book.Title = dto.Title;
            book.Author = dto.Author;
            book.Year = dto.Year;
            book.Genre = dto.Genre;
            book.Pages = dto.Pages;
            book.PublisherId = dto.PublisherId;

            await _bookRepository.UpdateAsync(book);
            await _bookRepository.SaveChangesAsync();
        }

        public async Task<bool> ToggleFavoriteAsync(int bookId, int userId)
        {
            // Find existing UserBook record
            var userBook = await _context.UserBooks
                .FirstOrDefaultAsync(ub => ub.UserId == userId && ub.BookId == bookId);

            if (userBook == null)
            {
                // Create new UserBook record (add to shelf)
                userBook = new UserBook
                {
                    UserId = userId,
                    BookId = bookId,
                    IsFavorite = true,
                    AddedAt = DateTime.UtcNow
                };
                _context.UserBooks.Add(userBook);
            }
            else
            {
                // Toggle favorite status
                userBook.IsFavorite = !userBook.IsFavorite;
                _context.UserBooks.Update(userBook);
            }

            await _context.SaveChangesAsync();
            return userBook.IsFavorite;
        }

        public async Task DeleteBookAsync(int id, int userId, string role)
        {
            ValidateEditorOrAdmin(role);

            var book = await _bookRepository.GetByIdAsync(id);
            if (book == null)
                throw new NotFoundException("Book", id);

            await _bookRepository.DeleteAsync(book);
            await _bookRepository.SaveChangesAsync();
        }

        private void ValidateEditorOrAdmin(string role)
        {
            if (role != "editor" && role != "admin")
                throw new ForbiddenException("Only editors and admins can perform this action");
        }

    }
}
