namespace BookLibrary.Models
{
    public class User
    {
        public int Id { get; set; }
        public string UserName { get; set; } = null!;
        public string PasswordHash { get; set; } = null!;
        public string Role { get; set; } = "reader";

        public ICollection<Book> Books { get; set; } = new List<Book>();
        public ICollection<UserBook> UserBooks { get; set; } = new List<UserBook>();
    }
}
