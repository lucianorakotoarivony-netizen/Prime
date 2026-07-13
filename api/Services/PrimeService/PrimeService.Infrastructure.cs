using api.Constants;
using api.Data;
using api.Models.Dtos.Prime;
using api.Models.Entities.Primes;
using Microsoft.EntityFrameworkCore;

namespace api.Services.PrimeService;

public partial class PrimeService
{
    override public async Task<IQueryable<Prime>> Query(ApplicationDbContext context, string userId, string role)
    {
        IQueryable<Prime> query = context.Primes.Include(p => p.Contract).Include(p => p.ClientRevenue);
        if (role == UserRole.VENDOR) query = query.Where(p => p.Contract.CreatedById == userId);
        return query;
    }

    override public PrimeResponseDto ToResponseDto(Prime prime)
    {
        return new()
        {
            Id = prime.Id,
            ContractId = prime.Contract.Id,
            ClientRevenueId = prime.ClientRevenue.Id,
            ClientName = prime.Contract?.ClientName ?? "Inconnu",
            PrimeCat1 = prime.PrimeCat1,
            PrimeCat2 = prime.PrimeCat2,
            TotalPrime = prime.TotalPrime,
        };
    }
    override protected Prime CreatingEntity(CreatePrimeDto dto, string createdBy)
    {
        return new()
        {
            ClientRevenueId = dto.ClientRevenueId,
            ContractId = dto.ContractId,
            PrimeCat1 = 0,
            PrimeCat2 = 0,
            IsActive = true,
            TotalPrime = 0
        };
    }

    override public void AbleToCreate(CreatePrimeDto dto)
    {
        throw new NotImplementedException();
    }

    override public void ApplyUpdate(Prime entity, UpdatePrimeDto dto)
    {
        throw new NotImplementedException();
    }
}