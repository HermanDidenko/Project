using System.ComponentModel.DataAnnotations;

public class CreateBookDto
{
    [Required]
    [StringLength(200, MinimumLength = 1)]
    public string Title { get; set; } = string.Empty;

    [Required]
    [StringLength(100, MinimumLength = 1)]
    public string Author { get; set; } = string.Empty;

    [Range(1000, 2100)]
    public int Year { get; set; }

    [Required]
    [StringLength(50, MinimumLength = 1)]
    public string Genre { get; set; } = string.Empty;

    [Range(1, 10000)]
    public int Pages { get; set; }

    public int? PublisherId { get; set; }
}