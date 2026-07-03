
using api.Constants;
using api.Data.ModelConfigurator;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace api.Models.Entities.Users;

public class UserConfiguration : BaseEntityConfigurator<User>
{
    public override void Configure(EntityTypeBuilder<User> builder)
    {
        builder.ToTable(u => u.HasCheckConstraint(UsersConstrains.CK_USER_ROLE, UsersConstrains.SQL_USER_ROLE));
        builder.Property(u => u.Role).HasDefaultValue(UserRole.VENDOR);
    }
}