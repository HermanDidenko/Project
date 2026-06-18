namespace BookLibrary.Models.DTOs
{
    public class UserDto
    {
        public int Id { get; set; }
        public string UserName { get; set; } = null!;
        public string Role { get; set; } = null!;
    }
}