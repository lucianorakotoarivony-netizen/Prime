
using api.Constants;
using api.Data;
using api.Models.Dtos.Prime;
using api.Models.Entities.ClientRevenues;
using api.Models.Entities.Contracts;
using api.Models.Entities.Primes;
using Microsoft.EntityFrameworkCore;


namespace api.Services.PrimeService;

public partial class PrimeService(IDbContextFactory<ApplicationDbContext> dbFactory) :
    EntityService<Prime, PrimeResponseDto, CreatePrimeDto, UpdatePrimeDto>(dbFactory)
{
    private readonly IDbContextFactory<ApplicationDbContext> _dbFactory = dbFactory;
    public override async Task<PrimeResponseDto> CreateEntityAsync(CreatePrimeDto dto, string createdBy)
    {
        await using ApplicationDbContext context = await _dbFactory.CreateDbContextAsync();
        Contract? contract = await context.Contracts.AsNoTracking().FirstOrDefaultAsync(c => c.Id == dto.ContractId)
        ?? throw new InvalidOperationException(MybeautifullContractErrorMessages.UnauthorizedOrNotFound);
        ClientRevenue? clientRevenue = await context.ClientRevenues.AsNoTracking().FirstOrDefaultAsync(cr => cr.Id == dto.ClientRevenueId)
        ?? throw new InvalidOperationException(MybeautifullContractErrorMessages.UnauthorizedOrNotFound);
        Prime prime = CreatingEntity(dto, createdBy);
        context.Attach(contract);
        context.Attach(clientRevenue);
        prime.PrimeCat1 = PrimeCat1(clientRevenue, contract);
        prime.PrimeCat2 = PrimeCat2(clientRevenue, contract);
        prime.TotalPrime = TotalPrime(clientRevenue, contract);
        context.Add(prime);
        await context.SaveChangesAsync();
        return ToResponseDto(prime);
    }
    public override async Task<PrimeResponseDto> UpdateEntityAsync(UpdatePrimeDto dto, int entityId, string userId,  string role)
    {
        await using ApplicationDbContext context = await _dbFactory.CreateDbContextAsync();
        IQueryable<Prime> query = await Query(context, userId, role);
        Prime? entity = await query.FirstOrDefaultAsync(e => e.ClientRevenueId == dto.ClientRevenueId)
        ??
        throw new InvalidOperationException(MybeautifullContractErrorMessages.UnauthorizedOrNotFound);
        Contract? contract = await context.Contracts.AsNoTracking().FirstOrDefaultAsync(c => c.Id == dto.ContractId)
        ?? throw new InvalidOperationException(MybeautifullContractErrorMessages.UnauthorizedOrNotFound);
        ClientRevenue? clientRevenue = await context.ClientRevenues.AsNoTracking().FirstOrDefaultAsync(cr => cr.Id == dto.ClientRevenueId)
        ?? throw new InvalidOperationException(MybeautifullContractErrorMessages.UnauthorizedOrNotFound);
        entity.PrimeCat1 = PrimeCat1(clientRevenue, contract);
        entity.PrimeCat2 = PrimeCat2(clientRevenue, contract);
        entity.TotalPrime = TotalPrime(clientRevenue, contract);
        await context.SaveChangesAsync();
        return ToResponseDto(entity);
    }
}