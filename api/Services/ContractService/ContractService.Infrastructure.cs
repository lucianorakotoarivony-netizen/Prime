using api.Constants;
using api.Data;
using api.Models.Dtos.Contract;
using api.Models.Entities.Contracts;
using Microsoft.EntityFrameworkCore;

namespace api.Services.ContractService;

public partial class ContractService
{
    override protected ContractResponseDto ToResponseDto(Contract contract)
    {
        return new ContractResponseDto
        {
            Id = contract.Id,
            ClientName = contract.ClientName,
            ContractDate = contract.ContractDate,
            CreatedBy = contract.CreatedBy?.UserName ?? "Inconnu",
            IsActive = contract.IsActive,
            Cat1Threshold1 = contract.Cat1Threshold1,
            Cat1Threshold2 = contract.Cat1Threshold2,
            Cat1Threshold3 = contract.Cat1Threshold3,
            Cat1Rate1 = contract.Cat1Rate1,
            Cat1Rate2 = contract.Cat1Rate2,
            Cat1Rate3 = contract.Cat1Rate3,
            Cat1Rate4 = contract.Cat1Rate4,
            Cat2Rate = contract.Cat2Rate
        };
    }

    override protected async Task<IQueryable<Contract>> Query(ApplicationDbContext context, string userId, string role)
    {
        IQueryable<Contract> query = context.Contracts.Include(c => c.CreatedBy);
        if (role == UserRole.VENDOR)
        {
            query = query.Where(c => c.CreatedById == userId);
        }
        return query;
    }

    override protected void ApplyUpdate(Contract contract, UpdateContractDto dto)
    {
        contract.ClientName = dto.ClientName ?? contract.ClientName;
        contract.ContractDate = dto.ContractDate ?? contract.ContractDate;
        contract.Cat1Threshold1 = dto.Cat1Threshold1 ?? contract.Cat1Threshold1;
        contract.Cat1Threshold2 = dto.Cat1Threshold2 ?? contract.Cat1Threshold2;
        contract.Cat1Threshold3 = dto.Cat1Threshold3 ?? contract.Cat1Threshold3;
        contract.Cat1Rate1 = dto.Cat1Rate1 ?? contract.Cat1Rate1;
        contract.Cat1Rate2 = dto.Cat1Rate2 ?? contract.Cat1Rate2;
        contract.Cat1Rate3 = dto.Cat1Rate3 ?? contract.Cat1Rate3;
        contract.Cat1Rate4 = dto.Cat1Rate4 ?? contract.Cat1Rate4;
        contract.Cat2Rate = dto.Cat2Rate ?? contract.Cat2Rate;
    }

    override protected void AbleToCreate(CreateContractDto dto)
    {
        bool thresholdValid = dto.Cat1Threshold1 < dto.Cat1Threshold2 && dto.Cat1Threshold2 < dto.Cat1Threshold3;
        bool rateValid = dto.Cat1Rate1 >= 0 && dto.Cat1Rate2 > 0 && dto.Cat1Rate3 > 0 && dto.Cat1Rate4 > 0 && dto.Cat2Rate > 0;     
        if (!thresholdValid)
        {
            throw new InvalidOperationException(MybeautifullContractErrorMessages.InvalidThresholds);
        }
        if (!rateValid)
        {
            throw new InvalidOperationException(MybeautifullContractErrorMessages.InvalidRates);
        }
    }
    override protected Contract CreatingEntity(CreateContractDto dto, string createdBy)
    {
        AbleToCreate(dto);
        return new()
        {
            ClientName = dto.ClientName,
            ContractDate = DateTime.SpecifyKind(dto.ContractDate, DateTimeKind.Utc),
            CreatedById = createdBy,
            IsActive = true,
            Cat1Threshold1 = dto.Cat1Threshold1,
            Cat1Threshold2 = dto.Cat1Threshold2,
            Cat1Threshold3 = dto.Cat1Threshold3,
            Cat1Rate1 = dto.Cat1Rate1,
            Cat1Rate2 = dto.Cat1Rate2,
            Cat1Rate3 = dto.Cat1Rate3,
            Cat1Rate4 = dto.Cat1Rate4,
            Cat2Rate = dto.Cat2Rate
        };
    }
}