
using api.Models.Dtos.Auth;
using api.Models.Dtos.Login;
using api.Models.Dtos.Register;

namespace api.Services.Interfaces;
public interface IAuthService
{
    Task<AuthResponseRegisterDto> RegisterAsync(RegisterDto register);
    Task<AuthResponseLoginDto> LoginAsync(LoginDto login);
}