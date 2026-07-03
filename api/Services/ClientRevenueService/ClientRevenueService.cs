
using api.Models.Entities.Contracts;
using api.Data;
using api.Models.Dtos.ClientRevenue;
using api.Models.Entities.ClientRevenues;
using Microsoft.EntityFrameworkCore;
using api.Constants;

namespace api.Services.ClientRevenueService;

public partial class ClientRevenueService(IDbContextFactory<ApplicationDbContext> dbFactory) :
EntityService<ClientRevenue, ClientRevenueResponseDto, CreateClientRevenueDto, UpdateClientRevenueDto>(dbFactory)
{

    private readonly IDbContextFactory<ApplicationDbContext> _dbFactory = dbFactory;

    public override async Task<ClientRevenueResponseDto> CreateEntityAsync(CreateClientRevenueDto dto, string createdBy)
    {
        await using ApplicationDbContext context = await _dbFactory.CreateDbContextAsync();
        Contract? contract = await context.Contracts.FirstOrDefaultAsync(c => c.Id == dto.ContractId)
            ?? throw new InvalidOperationException(MybeautifullContractErrorMessages.UnauthorizedOrNotFound);
        ClientRevenue entity = CreatingEntity(dto, createdBy);
        entity.Contract = contract;
        context.Add(entity);
        await context.SaveChangesAsync();
        return ToResponseDto(entity);
    }
}