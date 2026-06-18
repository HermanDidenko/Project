using BookLibrary.Models;
using BookLibrary.Exceptions;
using BookLibrary.Services.Interfaces;
using BookLibrary.Core.Interfaces;

namespace BookLibrary.Services
{
    public class PublisherService : IPublisherService
    {
        private readonly IPublisherRepository _publisherRepository;

        public PublisherService(IPublisherRepository publisherRepository)
        {
            _publisherRepository = publisherRepository;
        }

        public async Task<List<Publisher>> GetAllAsync()
        {
            var publishers = await _publisherRepository.GetAllAsync();
            return publishers.OrderBy(p => p.Name).ToList();
        }

        public async Task<Publisher> GetByIdAsync(int id)
        {
            var publisher = await _publisherRepository.GetByIdAsync(id);
            if (publisher == null)
                throw new NotFoundException("Publisher", id);

            return publisher;
        }

        public async Task<Publisher> CreateAsync(Publisher publisher)
        {
            await _publisherRepository.AddAsync(publisher);
            await _publisherRepository.SaveChangesAsync();
            return publisher;
        }

        public async Task UpdateAsync(int id, Publisher publisher)
        {
            var existing = await _publisherRepository.GetByIdAsync(id);
            if (existing == null)
                throw new NotFoundException("Publisher", id);

            existing.Name = publisher.Name;
            await _publisherRepository.UpdateAsync(existing);
            await _publisherRepository.SaveChangesAsync();
        }

        public async Task DeleteAsync(int id)
        {
            var publisher = await _publisherRepository.GetByIdAsync(id);
            if (publisher == null)
                throw new NotFoundException("Publisher", id);

            await _publisherRepository.DeleteAsync(publisher);
            await _publisherRepository.SaveChangesAsync();
        }

        public async Task<Publisher?> FindByNameAsync(string name)
        {
            if (string.IsNullOrWhiteSpace(name))
                return null;

            return await _publisherRepository.GetByNameAsync(name);
        }
    }
}
