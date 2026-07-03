
using api.Constants;
using api.Data;
using Microsoft.EntityFrameworkCore;

namespace api.Services;
public abstract partial class EntityService<TEntity, TResponse, TCreate, TUpdate>
{
    public abstract Task<IQueryable<TEntity>> Query(ApplicationDbContext context, string userId, string role);
    public abstract void AbleToCreate(TCreate dto);
    public abstract void ApplyUpdate(TEntity entity, TUpdate dto);
    protected abstract TEntity CreatingEntity(TCreate dto, string createdBy);
    public abstract TResponse ToResponseDto(TEntity entity);
    private async Task ExecuteDeleteOrRestoreEntityAsync(int entityId, string userId, string role, bool statusIsActive)
    {
        await using ApplicationDbContext context = await dbFactory.CreateDbContextAsync();
        IQueryable<TEntity> query = await Query(context, userId, role);
        int rowsAffected = await query
            .Where(e => e.Id == entityId)
            .ExecuteUpdateAsync(setters => setters.SetProperty(e => e.IsActive, statusIsActive));
        if (rowsAffected == 0)
        {
            throw new InvalidOperationException(MybeautifullContractErrorMessages.UnauthorizedOrNotFound);
        }
    }
}