
using System.Security.Claims;
using api.Constants;
using Microsoft.AspNetCore.Mvc;


namespace api.Controllers;

public abstract class InfrastructureController: ControllerBase
{
    static readonly string [] userRole = [UserRole.MANAGER, UserRole.VENDOR];

    private string? GetUserRole() => User.FindFirstValue(ClaimTypes.Role);

    private string? GetUserId() => User.FindFirstValue(ClaimTypes.NameIdentifier);

    private static bool AbleToCallService(string? userId, string? role)

        => (userId != null) && (role != null) && userRole.Contains(role);

    private static bool IsAdmin(string? role) => role == UserRole.MANAGER;

    public async Task<ActionResult<T>> ExecuteActionHttpAsync<T>(Func<string, string, Task<T>> serviceMethod)
    {
        if(!ModelState.IsValid) return BadRequest(ModelState);
        string? userId = GetUserId();
        string? role = GetUserRole();
        if (!AbleToCallService(userId, role)) return Unauthorized(MybeautifullContractErrorMessages.GetOutOfMyApp);
        T result = await serviceMethod(userId!, role!); //Inutile de râler, ici on est safe donc ta gueule le compilateur
        return Ok(result);
    }

    public async Task<ActionResult> ExecuteActionVoidAsync(Func<string, string, Task> serviceMethod, bool adminOnly = false)
    {
        if(!ModelState.IsValid) return BadRequest(ModelState);
        string? userId = GetUserId();
        string? role = GetUserRole();
        if (!AbleToCallService(userId, role)) return Unauthorized(MybeautifullContractErrorMessages.GetOutOfMyApp);
        if (adminOnly && !IsAdmin(role)) return Unauthorized(MybeautifullContractErrorMessages.YoungPadawan);
        await serviceMethod(userId!, role!);
        return NoContent();
    }
}