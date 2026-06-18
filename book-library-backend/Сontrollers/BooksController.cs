using Microsoft.AspNetCore.Mvc;
using BookLibrary.Models;
using BookLibrary.Models.DTOs;
using BookLibrary.Services;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;
using BookLibrary.Services.Interfaces;
using BookLibrary.Mappings;

namespace BookLibrary.Controllers
{
    [Authorize]
    [ApiController]
    [Route("api/[controller]")]
    public class BooksController : ControllerBase
    {
        private readonly IBookService _bookService;

        public BooksController(IBookService bookService)
        {
            _bookService = bookService;
        }
        protected string GetUserRole()
        {
            return User.FindFirst(System.Security.Claims.ClaimTypes.Role)?.Value
                   ?? "reader";
        }
        private int GetUserId()
        {
            var userIdClaim =
                User.FindFirst(ClaimTypes.NameIdentifier)?.Value ??
                User.FindFirst("id")?.Value;

            return int.Parse(userIdClaim!);
        }

        // PATCH: api/Books/5/favorite
        [HttpPatch("{id}/favorite")]
        public async Task<IActionResult> ToggleFavorite(int id)
        {
            var userId = GetUserId();
            var isFavorite = await _bookService.ToggleFavoriteAsync(id, userId);

            return Ok(new
            {
                id,
                isFavorite
            });
        }

        // GET: api/Books
        [HttpGet]
        public async Task<ActionResult<PagedResult<BookDto>>> GetBooks([FromQuery] BookQueryParameters query)
        {
            var userId = GetUserId();
            var role = GetUserRole();

            var result = await _bookService.GetAllBooksDtoAsync(query, userId, role);
            return Ok(result);
        }

        // GET: api/Books/5
        [HttpGet("{id}")]
        public async Task<ActionResult<BookDto>> GetBookById(int id)
        {
            var userId = GetUserId();

            var book = await _bookService.GetBookByIdAsync(id, userId);

            return Ok(book.ToDto());
        }

        // POST: api/Books
        [HttpPost]
        [Authorize]
        public async Task<ActionResult<BookDto>> PostBook([FromBody] CreateBookDto dto)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            var userId = GetUserId();

            var book = new Book
            {
                Title = dto.Title,
                Author = dto.Author,
                Year = dto.Year,
                Genre = dto.Genre,
                Pages = dto.Pages,
                PublisherId = dto.PublisherId,
                UserId = userId
            };

            var created = await _bookService.AddBookAsync(book, userId);

            var resultDto = new BookDto
            {
                Id = created.Id,
                Title = created.Title,
                Author = created.Author,
                Year = created.Year,
                Genre = created.Genre,
                Pages = created.Pages,
                IsFavorite = false,
                PublisherId = created.PublisherId,
                PublisherName = created.Publisher?.Name
            };

            return CreatedAtAction(nameof(GetBookById), new { id = resultDto.Id }, resultDto);
        }
        // PUT: api/Books/5
        [Authorize]
        [HttpPut("{id}")]
        public async Task<IActionResult> PutBook(
            int id,
            [FromBody] UpdateBookDto dto)
        {
            var userId = GetUserId();
            var role = GetUserRole();

            await _bookService.UpdateBookAsync(id, dto, userId, role);

            return NoContent();
        }



        // DELETE: api/Books/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteBook(int id)
        {
            var userId = GetUserId();
            var role = GetUserRole();

            await _bookService.DeleteBookAsync(id, userId, role);

            return NoContent();
        }

    }
}
