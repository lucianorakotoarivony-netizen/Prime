
using api.Constants;
using api.Data;
using api.Models.Dtos.ClientRevenue;
using api.Models.Entities.ClientRevenues;
using Microsoft.EntityFrameworkCore;

namespace api.Services.ClientRevenueService;

public partial class ClientRevenueService
{
    override protected async Task<IQueryable<ClientRevenue>> Query(ApplicationDbContext context, string userId, string role)
    {
        IQueryable<ClientRevenue> query = context.ClientRevenues.Include(cr => cr.CreatedBy)
            .Include(cr => cr.Contract);
        if(role == UserRole.VENDOR)
        {
            query = query.Where(cr => cr.CreatedById == userId);
        }
        return query;
    }
    override protected ClientRevenueResponseDto ToResponseDto(ClientRevenue clientRevenue)
    {
        return new ClientRevenueResponseDto
        {
            Id = clientRevenue.Id,
            ContractId = clientRevenue.Contract.Id,
            CaHt = clientRevenue.CaHt,
            CaWeb = clientRevenue.CaWeb,
            IsActive = clientRevenue.IsActive,
            ClientName = clientRevenue.Contract.ClientName ?? "Inconnu",
            CreatedBy = clientRevenue.CreatedBy?.UserName ?? "Inconnu"
        };
    }
    override protected void ApplyUpdate(ClientRevenue clientRevenue, UpdateClientRevenueDto dto)
    {
        clientRevenue.ContractId = dto.ContractId ?? clientRevenue.ContractId;
        clientRevenue.CaHt = dto.CaHt ?? clientRevenue.CaHt;
        clientRevenue.CaWeb = dto.CaWeb ?? clientRevenue.CaWeb;
    }

    override protected void AbleToCreate(CreateClientRevenueDto dto)
    {
        bool validCaHt = dto.CaHt >= 0;
        bool validCaWeb = dto.CaWeb >= 0;
        if (!validCaHt || !validCaWeb)
        {
            throw new InvalidOperationException(MybeautifullContractErrorMessages.InvalidCa);
        }
    }

    override protected ClientRevenue CreatingEntity(CreateClientRevenueDto dto, string createdBy)
    {
        AbleToCreate(dto);
        return new()
        {
            ContractId = dto.ContractId,
            CaHt = dto.CaHt,
            CaWeb = dto.CaWeb,
            IsActive = true,
            CreatedById = createdBy
        };
    }
}