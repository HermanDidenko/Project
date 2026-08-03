using Microsoft.AspNetCore.Mvc;
using BookLibrary.Models;
using BookLibrary.Models.DTOs;
using BookLibrary.Services;
using Microsoft.AspNetCore.Authorization;
using BookLibrary.Services.Interfaces;
using BookLibrary.Mappings;

namespace BookLibrary.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class PublishersController : ControllerBase
    {
        private readonly IPublisherService _publisherService;

        public PublishersController(IPublisherService publisherService)
        {
            _publisherService = publisherService;
        }

        // -------------------------------------------
        // GET: api/publishers
        // -------------------------------------------
        [HttpGet]
        public async Task<ActionResult<IEnumerable<PublisherDto>>> GetAll()
        {
            var pubs = await _publisherService.GetAllAsync();
            return Ok(pubs.ToDto());
        }

        // -------------------------------------------
        // GET: api/publishers/5
        // -------------------------------------------
        [HttpGet("{id:int}")]
        public async Task<ActionResult<PublisherDto>> GetById(int id)
        {
            var pub = await _publisherService.GetByIdAsync(id);
            return Ok(pub.ToDto());
        }

        // -------------------------------------------
        // POST: api/publishers
        // -------------------------------------------
        [HttpPost]
        [Authorize(Roles = "admin,editor")]
        public async Task<ActionResult<PublisherDto>> Create([FromBody] CreatePublisherDto dto)
        {
            if (string.IsNullOrWhiteSpace(dto.Name))
                return BadRequest("Publisher name cannot be empty.");

            var publisher = new Publisher { Name = dto.Name };
            var created = await _publisherService.CreateAsync(publisher);
            return CreatedAtAction(nameof(GetById), new { id = created.Id }, created.ToDto());
        }

        // -------------------------------------------
        // PUT: api/publishers/5
        // -------------------------------------------
        [HttpPut("{id:int}")]
        public async Task<IActionResult> Update(int id, [FromBody] UpdatePublisherDto dto)
        {
            var publisher = await _publisherService.GetByIdAsync(id);
            if (publisher == null)
                return NotFound();

            publisher.Name = dto.Name;
            await _publisherService.UpdateAsync(id, publisher);
            return NoContent();
        }


        // -------------------------------------------
        // DELETE: api/publishers/5
        // -------------------------------------------
        [HttpDelete("{id:int}")]
        public async Task<IActionResult> Delete(int id)
        {
            await _publisherService.DeleteAsync(id);
            return NoContent();
        }


        // ---------------------------------------------------------
        // NEW ENDPOINT FOR AI — FIND OR CREATE PUBLISHER
        // GET: api/publishers/find?name=Oxford
        // ---------------------------------------------------------
        [HttpGet("find")]
        [Authorize(Roles = "admin,editor")]
        public async Task<ActionResult<int>> FindPublisher([FromQuery] string name)
        {
            if (string.IsNullOrWhiteSpace(name))
                return BadRequest("Publisher name cannot be empty.");

            // Find existing
            var existing = await _publisherService.FindByNameAsync(name);
            if (existing != null)
                return Ok(existing.Id);

            // Create new
            var created = await _publisherService.CreateAsync(new Publisher { Name = name });

            return Ok(created.Id);
        }
    }
}
