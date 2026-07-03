using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace api.Data.ModelConfigurator;

public abstract class BaseEntityConfigurator<TEntity> : IEntityConfigurator, IEntityTypeConfiguration<TEntity> where TEntity : class
{
    public abstract void Configure(EntityTypeBuilder<TEntity> builder);

    public void Configure(ModelBuilder builder)
    {
        Configure(builder.Entity<TEntity>());
    }
}