using System.Collections.Generic;
using System.Linq;
using BookLibrary.Models;
using BookLibrary.Models.DTOs;

namespace BookLibrary.Mappings
{
    public static class MappingExtensions
    {
        public static PublisherDto ToDto(this Publisher publisher)
        {
            if (publisher == null) return null!;
            
            return new PublisherDto
            {
                Id = publisher.Id,
                Name = publisher.Name
            };
        }

        public static IEnumerable<PublisherDto> ToDto(this IEnumerable<Publisher> publishers)
        {
            if (publishers == null) return Enumerable.Empty<PublisherDto>();
            
            return publishers.Select(ToDto);
        }

        public static BookDto ToDto(this Book book)
        {
            if (book == null) return null!;
            
            return new BookDto
            {
                Id = book.Id,
                Title = book.Title,
                Author = book.Author,
                Year = book.Year,
                Genre = book.Genre,
                Pages = book.Pages,
                IsFavorite = book.IsFavorite,
                // IsOnShelf domyślnie może pozostać false, o ile nie jest ustawiane gdzie indziej
                PublisherId = book.PublisherId,
                PublisherName = book.Publisher?.Name
            };
        }
    }
}
