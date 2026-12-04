using TP3_API.Models;

namespace TP3_API.Repositories
{
    public interface IVoitureRepository
    {
        Task<List<Voiture>> GetAllAsync();
        Task<Voiture?> GetByIdAsync(int id);
        Task AddAsync(Voiture voiture);
        Task UpdateAsync(Voiture voiture);
        Task DeleteAsync(Voiture voiture);
    }
}
