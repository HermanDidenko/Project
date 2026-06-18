using System.Net;
using FluentAssertions;
using Xunit;

namespace BookLibrary.Tests
{
    public class BooksControllerExceptionTests
        : IClassFixture<CustomWebApplicationFactory>
    {
        private readonly HttpClient _client;

        public BooksControllerExceptionTests(CustomWebApplicationFactory factory)
        {
            _client = factory.CreateClient();
        }

        [Fact]
        public async Task GetBook_ShouldReturn401_WhenUnauthorized()
        {
            var response = await _client.GetAsync("/api/books/999");

            response.StatusCode.Should().Be(HttpStatusCode.Unauthorized);
        }
    }
}
