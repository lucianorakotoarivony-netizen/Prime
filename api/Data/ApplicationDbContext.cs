using Microsoft.EntityFrameworkCore;
using api.Models.Entities.Contracts;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using api.Models.Entities.Users;
using api.Data.ModelConfigurator;
using api.Models.Entities.ClientRevenues;
using api.Models.Entities.Primes;

namespace api.Data;

public class ApplicationDbContext(DbContextOptions<ApplicationDbContext> options): IdentityDbContext<User>(options)
{
    public DbSet<Contract> Contracts => Set<Contract>();
    public DbSet<ClientRevenue> ClientRevenues => Set<ClientRevenue>();
    public DbSet<Prime> Primes => Set<Prime>();
    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);
        foreach(Type type in builder.Model.GetEntityTypes().Select(e => e.ClrType))
        {
            IEntityConfigurator? configurator = DynamicEntityConfiguratorFactory.CreateForEntity(type);
            configurator?.Configure(builder);
        }
    }
}