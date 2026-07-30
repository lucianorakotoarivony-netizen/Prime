
using api.Constants;
using api.Data;
using api.Models.Interface;
using api.Services.Interfaces;
using Microsoft.EntityFrameworkCore;


namespace api.Services;

public abstract partial class EntityService<TEntity, TResponse, TCreate, TUpdate>(
     IDbContextFactory<ApplicationDbContext> dbFactory) :
        IEntityService<TResponse, TCreate, TUpdate>
where TEntity: class, IIdentifiable
where TResponse: class, new()
{
    public virtual async Task<TResponse> CreateEntityAsync(TCreate dto, string createdBy)
    {
        AbleToCreate(dto);
        await using ApplicationDbContext context = await dbFactory.CreateDbContextAsync();
        TEntity entity = CreatingEntity(dto, createdBy);
        context.Add(entity);
        await context.SaveChangesAsync();
        return ToResponseDto(entity);
    }

    public async Task<List<TResponse>> GetAllEntityAsync(string userId, string role)
    {
        await using ApplicationDbContext context = await dbFactory.CreateDbContextAsync();
        IQueryable<TEntity> query = await Query(context, userId, role);
        IAsyncEnumerable<TEntity> entities = query.AsNoTracking().AsAsyncEnumerable();
        List<TResponse> responses = [];
        await foreach(TEntity entity in entities)
        {
            responses.Add(ToResponseDto(entity));
        }
        return responses;
    }

    public async Task<TResponse> GetOneEntityAsync(int entityId, string userId, string role)
    {
        await using ApplicationDbContext context = await dbFactory.CreateDbContextAsync();
        IQueryable<TEntity> query = await Query(context, userId, role);
        TEntity? entity = await query.AsNoTracking().FirstOrDefaultAsync(e => e.Id == entityId)
        ?? throw new InvalidOperationException(MybeautifullContractErrorMessages.UnauthorizedOrNotFound);
        return ToResponseDto(entity);
    }

    public virtual async Task<TResponse> UpdateEntityAsync(TUpdate dto, int entityId, string userId,  string role)
    {
        await using ApplicationDbContext context = await dbFactory.CreateDbContextAsync();
        IQueryable<TEntity> query = await Query(context, userId, role);
        TEntity? entity = await query.FirstOrDefaultAsync(e => e.Id == entityId)
        ??
        throw new InvalidOperationException(MybeautifullContractErrorMessages.UnauthorizedOrNotFound);
        ApplyUpdate(entity, dto);
        await context.SaveChangesAsync();
        return ToResponseDto(entity);
    }

    public async Task DeleteEntityAsync(int entityId, string userId, string role)
    {
        await ExecuteDeleteOrRestoreEntityAsync(entityId, userId, role, false);
    }

    public async Task RestoreEntityAsync(int entityId, string userId, string role)
    {
        await ExecuteDeleteOrRestoreEntityAsync(entityId, userId, role, true);
    }
}