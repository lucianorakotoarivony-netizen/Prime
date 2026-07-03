
using api.Data;
using api.Models.Dtos.Contract;
using api.Models.Entities.Contracts;
using Microsoft.EntityFrameworkCore;

namespace api.Services.ContractService;

public partial class ContractService(IDbContextFactory<ApplicationDbContext> dbFactory) :
EntityService<Contract, ContractResponseDto, CreateContractDto, UpdateContractDto>(dbFactory)
{
}