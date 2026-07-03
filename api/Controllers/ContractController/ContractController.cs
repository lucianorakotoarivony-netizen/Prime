
using api.Models.Dtos.Contract;
using api.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace api.Controllers.ContractController;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class ContractController(IEntityService<ContractResponseDto, CreateContractDto, UpdateContractDto> contractService): InfrastructureController
{
    [HttpGet]
    public async Task<ActionResult<List<ContractResponseDto>>> GetAll()
        => await ExecuteActionHttpAsync(contractService.GetAllEntityAsync);

    [HttpGet("{id}")]
    public async Task<ActionResult<ContractResponseDto>> GetOne(int id)
        => await ExecuteActionHttpAsync((userId, role) => contractService.GetOneEntityAsync(id, userId, role));

    [HttpPost]
    public async Task<ActionResult<ContractResponseDto>> Create([FromBody] CreateContractDto dto)
        => await ExecuteActionHttpAsync((userId, _) => contractService.CreateEntityAsync(dto, userId));

    [HttpPatch("{id}")]
    public async Task<ActionResult<ContractResponseDto>> Update([FromBody] UpdateContractDto dto, int id)
        => await ExecuteActionHttpAsync((userId, role) => contractService.UpdateEntityAsync(dto, id, userId, role));

    [HttpDelete("{id}")]
    public async Task<ActionResult> Delete(int id)
        => await ExecuteActionVoidAsync((userId, role) => contractService.DeleteEntityAsync(id, userId, role));

    [HttpPatch("{id}/restore")]
    public async Task<ActionResult> Restore(int id)
        => await ExecuteActionVoidAsync((userId, role) => contractService.RestoreEntityAsync(id, userId, role), true);
}