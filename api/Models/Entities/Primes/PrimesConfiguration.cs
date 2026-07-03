using api.Data.ModelConfigurator;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace api.Models.Entities.Primes;

public class PrimeConfiguration: BaseEntityConfigurator<Prime>
{
    public override void Configure(EntityTypeBuilder<Prime> builder)
    {
        builder.ToTable(p =>
        {
            p.HasCheckConstraint(PrimeConstrains.CK_PRIME_CAT1_POSITIVE, PrimeConstrains.SQL_PRIME_CAT1_POSITIVE);
            p.HasCheckConstraint(PrimeConstrains.CK_PRIME_CAT2_POSITIVE, PrimeConstrains.SQL_PRIME_CAT2_POSITIVE);
        });
        builder.Property(p => p.IsActive).HasDefaultValue(true);
    }
}