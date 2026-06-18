using System.ComponentModel.DataAnnotations;

namespace BookLibrary.Models.DTOs
{
    public class UpdateBookDto
    {
        [Required]
        public string Title { get; set; } = string.Empty;

        [Required]
        public string Author { get; set; } = string.Empty;

        public int Year { get; set; }

        public string Genre { get; set; } = string.Empty;

        public int Pages { get; set; }

        public int? PublisherId { get; set; }
    }
}
