namespace BookLibrary.Models.DTOs
{
    public class BookQueryParameters
    {
        public string? Search { get; set; }
        public string? Sort { get; set; }
        public int Page { get; set; } = 1;
        public int PageSize { get; set; } = 10;
        public bool? MyShelfOnly { get; set; }
        public bool? FavoriteOnly { get; set; }
        public int? PublisherId { get; set; }
    }
}