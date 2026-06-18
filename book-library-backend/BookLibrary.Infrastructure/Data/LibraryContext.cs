using BookLibrary.Models;
using Microsoft.EntityFrameworkCore;

namespace BookLibrary.Data
{
    public class LibraryContext : DbContext
    {
        public LibraryContext(DbContextOptions<LibraryContext> options) : base(options) { }

        public DbSet<Book> Books => Set<Book>();
        public DbSet<Publisher> Publishers => Set<Publisher>();
        public DbSet<User> Users => Set<User>();
        public DbSet<UserBook> UserBooks { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Settings for Books
            modelBuilder.Entity<Book>(e =>
            {
                e.Property(x => x.Title).IsRequired();
                e.Property(x => x.Author).IsRequired();
                e.Property(x => x.Genre).IsRequired();
                e.HasIndex(x => new { x.Title, x.Author }).IsUnique();
            });

            // Settings for Publishers
            modelBuilder.Entity<Publisher>(e =>
            {
                e.Property(x => x.Name).IsRequired();
            });

            // Relationship: Book - Publisher (many-to-one)
            modelBuilder.Entity<Book>()
                .HasOne(b => b.Publisher)
                .WithMany(p => p.Books)
                .HasForeignKey(b => b.PublisherId)
                .OnDelete(DeleteBehavior.SetNull);

            // --- New settings ---

            modelBuilder.Entity<UserBook>()
                .HasKey(ub => new { ub.UserId, ub.BookId });

            modelBuilder.Entity<UserBook>()
                .HasOne(ub => ub.User)
                .WithMany(u => u.UserBooks)
                .HasForeignKey(ub => ub.UserId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<UserBook>()
                .HasOne(ub => ub.Book)
                .WithMany(b => b.UserBooks)
                .HasForeignKey(ub => ub.BookId)
                .OnDelete(DeleteBehavior.Cascade);
        }
    }
}


