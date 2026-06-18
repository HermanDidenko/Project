using System;
using System.Net;
using System.Net.Http.Json;
using BookLibrary.Models.DTOs.Auth;
using FluentAssertions;
using Xunit;

namespace BookLibrary.Tests
{
    public class AuthControllerTests
        : IClassFixture<CustomWebApplicationFactory>
    {
        private readonly HttpClient _client;

        public AuthControllerTests(CustomWebApplicationFactory factory)
        {
            _client = factory.CreateClient();
        }

        [Fact]
        public async Task Register_ShouldReturn200_WhenDataIsValid()
        {
            var request = new RegisterDto
            {
                UserName = $"user_{Guid.NewGuid().ToString().Substring(0, 8)}",
                Password = "StrongPassword123"
            };

            var response = await _client.PostAsJsonAsync("/api/auth/register", request);

            response.StatusCode.Should().Be(HttpStatusCode.OK);
        }
    }
}

