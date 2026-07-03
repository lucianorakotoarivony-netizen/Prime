using api.Data.ModelConfigurator;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace api.Models.Entities.ClientRevenues;

public class ClientRevenuesConfiguration : BaseEntityConfigurator<ClientRevenue>
{
    public override void Configure(EntityTypeBuilder<ClientRevenue> builder)
    {
        builder.Property(cr => cr.IsActive).HasDefaultValue(true);
        builder.ToTable(cr =>
        {
            cr.HasCheckConstraint(ClientRevenueConstrains.CK_CA_HT_POSITIVE, ClientRevenueConstrains.SQL_CA_HT_POSITIVE);
            cr.HasCheckConstraint(ClientRevenueConstrains.CK_CA_WEB_POSITIVE, ClientRevenueConstrains.SQL_CA_WEB_POSITIVE);
        });
    }
}
