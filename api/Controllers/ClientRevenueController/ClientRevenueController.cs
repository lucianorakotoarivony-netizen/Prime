
using api.Models.Dtos.ClientRevenue;
using api.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace api.Controllers.ClientRevenueController;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class ClientRevenueController(IEntityService<ClientRevenueResponseDto, CreateClientRevenueDto, UpdateClientRevenueDto> clientRevenueService): InfrastructureController
{
    [HttpGet]
    public async Task<ActionResult<List<ClientRevenueResponseDto>>> GetAll()
        => await ExecuteActionHttpAsync(clientRevenueService.GetAllEntityAsync);

    [HttpGet("{id}")]
    public async Task<ActionResult<ClientRevenueResponseDto>> GetOne(int id)
        => await ExecuteActionHttpAsync((userId, role) => clientRevenueService.GetOneEntityAsync(id, userId, role));

    [HttpPost]
    public async Task<ActionResult<ClientRevenueResponseDto>> Create([FromBody] CreateClientRevenueDto dto)
        => await ExecuteActionHttpAsync((userId, _) => clientRevenueService.CreateEntityAsync(dto, userId));

    [HttpPatch("{id}")]
    public async Task<ActionResult<ClientRevenueResponseDto>> Update([FromBody] UpdateClientRevenueDto dto, int id)
        => await ExecuteActionHttpAsync((userId, role) => clientRevenueService.UpdateEntityAsync(dto, id, userId, role));

    [HttpDelete("{id}")]
    public async Task<ActionResult> Delete(int id)
        => await ExecuteActionVoidAsync((userId, role) => clientRevenueService.DeleteEntityAsync(id, userId, role));

    [HttpPatch("{id}/restore")]
    public async Task<ActionResult> Restore(int id)
        => await ExecuteActionVoidAsync((userId, role) => clientRevenueService.RestoreEntityAsync(id, userId, role), true);

}