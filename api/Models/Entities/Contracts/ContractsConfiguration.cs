
using api.Data.ModelConfigurator;
using api.Models.Entities.Contracts;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace api.Models.Entities.Contracts;
public class ContractConfiguration : BaseEntityConfigurator<Contract>
{
    public override void Configure(EntityTypeBuilder<Contract> builder)
    {
        builder.Property(c => c.IsActive).HasDefaultValue(true);
        builder.ToTable(c =>
        {
            c.HasCheckConstraint(ContractConstrains.CK_RATES_POSITIVE, ContractConstrains.SQL_RATES_POSITIVE);
            c.HasCheckConstraint(ContractConstrains.CK_THRESHOLDS_POSITIVE, ContractConstrains.SQL_THRESHOLDS_POSITIVE);
            c.HasCheckConstraint(ContractConstrains.CK_THRESHOLDS_INCREASING, ContractConstrains.SQL_THRESHOLDS_INCREASING);
        });
    }
}