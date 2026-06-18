using System.ComponentModel.DataAnnotations;

namespace BookLibrary.Models.DTOs
{
    public class CreatePublisherDto
    {
        [Required]
        [StringLength(200, MinimumLength = 1)]
        public string Name { get; set; } = string.Empty;
    }
}
