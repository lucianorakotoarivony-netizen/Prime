
using api.Constants;
using api.Data;
using api.Models.Dtos.Prime;
using api.Domain.Calculs;
using Microsoft.EntityFrameworkCore;
using api.Models.Entities.Primes;
namespace api.Services.PrimeService;

public partial class PrimeService(IDbContextFactory<ApplicationDbContext> dbFactory) :
    EntityService<Prime, PrimeResponseDto, CreatePrimeDto, UpdatePrimeDto>(dbFactory)
{
    private readonly IDbContextFactory<ApplicationDbContext> _dbFactory = dbFactory;
    public override async Task<PrimeResponseDto> CreateEntityAsync(CreatePrimeDto dto, string createdBy)
    {
        await using ApplicationDbContext context = await _dbFactory.CreateDbContextAsync();
        Models.Entities.Contracts.Contract? modelContract =  await context.Contracts.AsNoTracking().FirstOrDefaultAsync(c => c.Id == dto.ContractId)
        ?? throw new InvalidOperationException(MybeautifullContractErrorMessages.UnauthorizedOrNotFound);
        Models.Entities.ClientRevenues.ClientRevenue? modelClientRevenue = await context.ClientRevenues.AsNoTracking().FirstOrDefaultAsync(cr => cr.Id == dto.ClientRevenueId)
        ?? throw new InvalidOperationException(MybeautifullContractErrorMessages.UnauthorizedOrNotFound);
        context.Attach(modelContract);
        context.Attach(modelClientRevenue);
        Contract contract = ContractToDomain(modelContract);
        ClientRevenue clientRevenue = ClientRevenueToDomain(modelClientRevenue);
        Prime prime = CreatingEntity(dto, createdBy);
        prime.PrimeCat1 = PrimeCalculator.primeCat1(clientRevenue, contract);
        prime.PrimeCat2 = PrimeCalculator.primeCat2(clientRevenue, contract);
        prime.TotalPrime = PrimeCalculator.totalPrime(clientRevenue, contract);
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
        Models.Entities.Contracts.Contract? modelContract = await context.Contracts.AsNoTracking().FirstOrDefaultAsync(c => c.Id == dto.ContractId)
        ?? throw new InvalidOperationException(MybeautifullContractErrorMessages.UnauthorizedOrNotFound);
        Models.Entities.ClientRevenues.ClientRevenue? modelClientRevenue = await context.ClientRevenues.AsNoTracking().FirstOrDefaultAsync(cr => cr.Id == dto.ClientRevenueId)
        ?? throw new InvalidOperationException(MybeautifullContractErrorMessages.UnauthorizedOrNotFound);
        Contract contract = ContractToDomain(modelContract);
        ClientRevenue clientRevenue = ClientRevenueToDomain(modelClientRevenue);
        entity.PrimeCat1 = PrimeCalculator.primeCat1(clientRevenue, contract);
        entity.PrimeCat2 = PrimeCalculator.primeCat2(clientRevenue, contract);
        entity.TotalPrime = PrimeCalculator.totalPrime(clientRevenue, contract);
        await context.SaveChangesAsync();
        return ToResponseDto(entity);
    }
}