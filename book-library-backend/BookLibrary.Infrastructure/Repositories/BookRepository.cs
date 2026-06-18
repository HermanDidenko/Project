using BookLibrary.Data;
using BookLibrary.Core.Interfaces;
using BookLibrary.Models;
using BookLibrary.Models.DTOs;
using Microsoft.EntityFrameworkCore;

namespace BookLibrary.Repositories
{
    public class BookRepository : Repository<Book>, IBookRepository
    {
        public BookRepository(LibraryContext context) : base(context)
        {
        }

        public async Task<PagedResult<BookDto>> GetAllBooksWithPaginationAsync(
            BookQueryParameters query,
            int userId,
            string role = "reader")
        {
            var dbQuery = _context.Books
                .Include(b => b.Publisher)
                .Include(b => b.UserBooks)
                .AsNoTracking()
                .AsQueryable();

            // Filtering
            if (query.MyShelfOnly == true)
            {
                dbQuery = dbQuery.Where(b => b.UserBooks.Any(ub => ub.UserId == userId));
            }

            if (query.FavoriteOnly == true)
            {
                dbQuery = dbQuery.Where(b => b.UserBooks.Any(ub => ub.UserId == userId && ub.IsFavorite));
            }

            if (!string.IsNullOrEmpty(query.Search))
            {
                dbQuery = dbQuery.Where(b =>
                    b.Title.Contains(query.Search) ||
                    b.Author.Contains(query.Search) ||
                    b.Genre.Contains(query.Search));
            }

            if (query.PublisherId.HasValue)
            {
                dbQuery = dbQuery.Where(b => b.PublisherId == query.PublisherId.Value);
            }

            // Sorting
            dbQuery = query.Sort?.ToLower() switch
            {
                "title" => dbQuery.OrderBy(b => b.Title),
                "author" => dbQuery.OrderBy(b => b.Author),
                "year" => dbQuery.OrderBy(b => b.Year),
                _ => dbQuery.OrderBy(b => b.Id)
            };

            var totalCount = await dbQuery.CountAsync();
            var items = await dbQuery
                .Skip((query.Page - 1) * query.PageSize)
                .Take(query.PageSize)
                .Select(b => new BookDto
                {
                    Id = b.Id,
                    Title = b.Title,
                    Author = b.Author,
                    Year = b.Year,
                    Genre = b.Genre,
                    Pages = b.Pages,
                    PublisherName = b.Publisher != null ? b.Publisher.Name : null,
                    IsFavorite = b.UserBooks.Any(ub => ub.UserId == userId && ub.IsFavorite),
                    IsOnShelf = b.UserBooks.Any(ub => ub.UserId == userId)
                })
                .ToListAsync();

            return new PagedResult<BookDto> 
            { 
                Items = items, 
                TotalCount = totalCount, 
                Page = query.Page, 
                PageSize = query.PageSize 
            };
        }

        public async Task<Book?> GetByIdWithPublisherAsync(int id)
        {
            return await _context.Books
                .Include(b => b.Publisher)
                .FirstOrDefaultAsync(b => b.Id == id);
        }

        public async Task<bool> ExistsByTitleAndAuthorAsync(string title, string author)
        {
            return await _context.Books
                .AnyAsync(b => b.Title.ToLower() == title.ToLower() &&
                               b.Author.ToLower() == author.ToLower());
        }

        public async Task<Book?> FindByTitleAndAuthorAsync(string title, string author)
        {
            return await _context.Books
                .FirstOrDefaultAsync(b => b.Title.ToLower() == title.ToLower() &&
                                          b.Author.ToLower() == author.ToLower());
        }
    }
}
