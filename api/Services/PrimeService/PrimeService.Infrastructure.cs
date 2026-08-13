using api.Constants;
using api.Data;
using api.Models.Dtos.Primes;
using api.Models.Entities.Primes;
using Microsoft.EntityFrameworkCore;
using api.Domain.Calculs;

namespace api.Services.PrimeService;

public partial class PrimeService
{
    override protected async Task<IQueryable<Prime>> Query(ApplicationDbContext context, string userId, string role)
    {
        IQueryable<Prime> query = context.Primes.Include(p => p.Contract).Include(p => p.ClientRevenue);
        if (role == UserRole.VENDOR) query = query.Where(p => p.Contract.CreatedById == userId);
        return query;
    }

    override protected PrimeResponseDto ToResponseDto(Prime prime)
    {
        return new PrimeResponseDto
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

    protected Prime CreatingPrime(CreatePrimeDto dto, Contract contract, ClientRevenue clientRevenue)
    {
        return new Prime
        {
            ClientRevenueId = dto.ClientRevenueId,
            ContractId = dto.ContractId,
            PrimeCat1 = PrimeCalculator.primeCat1(clientRevenue, contract),
            PrimeCat2 = PrimeCalculator.primeCat2(clientRevenue, contract),
            IsActive = true,
            TotalPrime = PrimeCalculator.totalPrime(clientRevenue, contract)
        };
    }

    protected static ClientRevenue ClientRevenueToDomain (Models.Entities.ClientRevenues.ClientRevenue modelClientRevenue)
    {
        return new (
            modelClientRevenue.CaHt,
            modelClientRevenue.CaWeb
        );
    }

    protected static Contract ContractToDomain (Models.Entities.Contracts.Contract modelContract)
    {
        return new (
            modelContract.Cat1Threshold1,
            modelContract.Cat1Threshold2,
            modelContract.Cat1Threshold3,
            modelContract.Cat1Rate1,
            modelContract.Cat1Rate2,
            modelContract.Cat1Rate3,
            modelContract.Cat1Rate4,
            modelContract.Cat2Rate
        );
    }
    override protected void AbleToCreate(CreatePrimeDto dto)
    {
        throw new NotImplementedException();
    }

    override protected void ApplyUpdate(Prime entity, UpdatePrimeDto dto)
    {
        throw new NotImplementedException();
    }

    override protected Prime CreatingEntity(CreatePrimeDto dto, string createdBy)
    {
        throw new NotImplementedException();
    }
}