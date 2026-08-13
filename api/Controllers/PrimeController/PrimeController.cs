
using api.Models.Dtos.Primes;
using api.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace api.Controllers.PrimeController;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class PrimeController(IEntityService<PrimeResponseDto, CreatePrimeDto, UpdatePrimeDto> primeService): InfrastructureController
{
    [HttpGet]
    public async Task<ActionResult<List<PrimeResponseDto>>> GetAll()
        => await ExecuteActionHttpAsync(primeService.GetAllEntityAsync);

    [HttpGet("{id}")]
    public async Task<ActionResult<PrimeResponseDto>> GetOne(int id)
        => await ExecuteActionHttpAsync((userId, role) => primeService.GetOneEntityAsync(id, userId, role));

    [HttpPost]
    public async Task<ActionResult<PrimeResponseDto>> Create([FromBody] CreatePrimeDto dto)
        => await ExecuteActionHttpAsync((userId, _) => primeService.CreateEntityAsync(dto, userId));

    [HttpPatch("{id}")]
    public async Task<ActionResult<PrimeResponseDto>> Update([FromBody] UpdatePrimeDto dto, int id)
        => await ExecuteActionHttpAsync((userId, role) => primeService.UpdateEntityAsync(dto, id, userId, role));

    [HttpDelete("{id}")]
    public async Task<ActionResult> Delete(int id)
        => await ExecuteActionVoidAsync((userId, role) => primeService.DeleteEntityAsync(id, userId, role));

    [HttpPatch("{id}/restore")]
    public async Task<ActionResult> Restore(int id)
        => await ExecuteActionVoidAsync((userId, role) => primeService.RestoreEntityAsync(id, userId, role), true);
}