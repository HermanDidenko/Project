using System;
using System.Net;
using System.Net.Http.Json;
using BookLibrary.Models.DTOs.Auth;
using FluentAssertions;
using Microsoft.AspNetCore.Mvc.Testing;
using Xunit;

namespace BookLibrary.Tests
{
    public class AuthControllerExceptionTests
        : IClassFixture<WebApplicationFactory<Program>>
    {
        private readonly HttpClient _client;

        public AuthControllerExceptionTests(WebApplicationFactory<Program> factory)
        {
            _client = factory.CreateClient();
        }

        [Fact]
        public async Task Register_ShouldReturn409_WhenUserAlreadyExists()
        {
            var username = $"ext_{Guid.NewGuid().ToString().Substring(0, 8)}";

            var request = new RegisterDto
            {
                UserName = username,
                Password = "StrongPassword123"
            };

            await _client.PostAsJsonAsync("/api/auth/register", request);
            var response = await _client.PostAsJsonAsync("/api/auth/register", request);

            response.StatusCode.Should().Be(HttpStatusCode.Conflict);
        }
    }
}
