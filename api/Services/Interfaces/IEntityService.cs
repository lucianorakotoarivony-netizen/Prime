namespace api.Services.Interfaces;
public interface IEntityService<TResponse, TCreate, TUpdate>
{
    Task<List<TResponse>> GetAllEntityAsync(string userId, string role);
    Task<TResponse> GetOneEntityAsync(int entityId, string userId, string role);
    Task<TResponse> CreateEntityAsync(TCreate dto, string createdBy);
    Task<TResponse> UpdateEntityAsync(TUpdate dto, int entityId, string userId, string role);
    Task DeleteEntityAsync(int entityId, string userId, string role);
    Task RestoreEntityAsync(int entityId, string userId, string role);
}