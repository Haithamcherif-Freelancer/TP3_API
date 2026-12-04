using Microsoft.EntityFrameworkCore;
using TP3_API.Models;

namespace TP3_API.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options)
            : base(options)
        {
        }

        public DbSet<Voiture> Voitures => Set<Voiture>();
    }
}
