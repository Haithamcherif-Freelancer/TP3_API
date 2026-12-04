using Microsoft.EntityFrameworkCore;
using TP3_API.Data;
using TP3_API.Models;

namespace TP3_API.Repositories
{
    public class VoitureRepository : IVoitureRepository
    {
        private readonly AppDbContext _dbContext;

        public VoitureRepository(AppDbContext dbContext)
        {
            _dbContext = dbContext;
        }

        public Task<List<Voiture>> GetAllAsync()
        {
            return _dbContext.Voitures.AsNoTracking().ToListAsync();
        }

        public Task<Voiture?> GetByIdAsync(int id)
        {
            return _dbContext.Voitures.FirstOrDefaultAsync(voiture => voiture.ID == id);
        }

        public async Task AddAsync(Voiture voiture)
        {
            await _dbContext.Voitures.AddAsync(voiture);
            await _dbContext.SaveChangesAsync();
        }

        public async Task UpdateAsync(Voiture voiture)
        {
            _dbContext.Voitures.Update(voiture);
            await _dbContext.SaveChangesAsync();
        }

        public async Task DeleteAsync(Voiture voiture)
        {
            _dbContext.Voitures.Remove(voiture);
            await _dbContext.SaveChangesAsync();
        }
    }
}
