using System.Threading.Tasks;
using BookLibrary.Data;
using BookLibrary.Exceptions;
using BookLibrary.Models.DTOs.Auth;
using BookLibrary.Services;
using BookLibrary.Repositories;
using Microsoft.EntityFrameworkCore;
using Xunit;

namespace BookLibrary.Tests
{
    public class UserServiceTests
    {
        private UserService CreateService(string dbName)
        {
            var options = new DbContextOptionsBuilder<LibraryContext>()
                .UseInMemoryDatabase(dbName)
                .Options;

            var context = new LibraryContext(options);
            return new UserService(new UserRepository(context));
        }

        [Fact]
        public async Task RegisterAsync_ShouldCreateUser_WhenDataIsValid()
        {
            // Arrange
            var service = CreateService("Register_Success");

            var dto = new RegisterDto
            {
                UserName = "john",
                Password = "password123"
            };

            // Act
            var user = await service.RegisterAsync(dto);

            // Assert
            Assert.NotNull(user);
            Assert.Equal("john", user.UserName);
        }

        [Fact]
        public async Task RegisterAsync_ShouldThrow_WhenUserAlreadyExists()
        {
            // Arrange
            var service = CreateService("Register_Duplicate");

            var dto = new RegisterDto
            {
                UserName = "alex",
                Password = "password123"
            };

            await service.RegisterAsync(dto);

            // Act + Assert
            await Assert.ThrowsAsync<UserAlreadyExistsException>(() =>
                service.RegisterAsync(dto));
        }
    }
}
