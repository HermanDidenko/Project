using BookLibrary.Data;
using BookLibrary.Models;
using BookLibrary.Services;
using BookLibrary.Exceptions;
using BookLibrary.Repositories;
using Microsoft.EntityFrameworkCore;
using Xunit;

public class BookServiceTests
{
    private LibraryContext GetDbContext()
    {
        var options = new DbContextOptionsBuilder<LibraryContext>()
            .UseInMemoryDatabase(databaseName: Guid.NewGuid().ToString())
            .Options;
        return new LibraryContext(options);
    }

    [Fact]
    public async Task AddBookAsync_ShouldNotDuplicateBooks_WhenSameTitleAndAuthor()
    {
        // Arrange
        var context = GetDbContext();
        var service = new BookService(new BookRepository(context), new UserRepository(context), context);
        var book = new Book { Title = "1984", Author = "George Orwell", Genre = "Dystopian" };
        
        // Act
        await service.AddBookAsync(book, 1); // First time
        await service.AddBookAsync(new Book { Title = "1984", Author = "George Orwell" }, 2); // Second time with a different user

        // Assert
        var count = await context.Books.CountAsync();
        Assert.Equal(1, count); // Only one book entry should exist
        var userLinks = await context.UserBooks.CountAsync();
        Assert.Equal(2, userLinks); // But two different users should have it on their shelves
    }

    [Fact]
    public async Task DeleteBookAsync_ShouldThrowForbidden_WhenUserIsReader()
    {
        // Arrange
        var context = GetDbContext();
        var service = new BookService(new BookRepository(context), new UserRepository(context), context);
        var book = new Book { Id = 1, Title = "Test" };
        context.Books.Add(book);
        await context.SaveChangesAsync();

        // Act & Assert
        await Assert.ThrowsAsync<ForbiddenException>(() => 
            service.DeleteBookAsync(1, 123, "reader"));
    }
}