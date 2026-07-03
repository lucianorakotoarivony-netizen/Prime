using Microsoft.EntityFrameworkCore;

namespace api.Data.ModelConfigurator;

public interface IEntityConfigurator
{
    void Configure(ModelBuilder builder);
}