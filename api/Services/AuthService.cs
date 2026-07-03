
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using api.Models.Dtos.Auth;
using api.Models.Dtos.Login;
using api.Models.Dtos.Register;
using api.Models.Entities.Users;
using api.Services.Interfaces;
using Microsoft.AspNetCore.Identity;
using Microsoft.IdentityModel.Tokens;

namespace api.Services;

public class AuthService(UserManager<User> userManager, IConfiguration configuration) : IAuthService
{
    public async Task<AuthResponseLoginDto> LoginAsync(LoginDto login)
    {
        User? user = await userManager.FindByNameAsync(login.Username);
        if (user == null || !await userManager.CheckPasswordAsync(user, login.Password))
        {
            throw new InvalidOperationException("Identifiants invalide");
        }
        string token = GenerateJwtToken(user);
        return new()
        {
            Username = user.UserName!,
            Role = user.Role,
            Token = token
        };
    }

    public async Task<AuthResponseRegisterDto> RegisterAsync(RegisterDto register)
    {
        User? existingUserByUsername = await userManager.FindByNameAsync(register.Username);
        User? existingUserByEmail = await userManager.FindByEmailAsync(register.Email);
        if (existingUserByEmail != null || existingUserByUsername != null)
        {
            throw new InvalidOperationException("Inscription impossible");
        }
        User user = new()
        {
            UserName = register.Username,
            Email = register.Email,
            Role = register.Role,
        };
        IdentityResult result = await userManager.CreateAsync(user, register.Password);
        if (!result.Succeeded)
        {
            string? error = string.Join(", ", result.Errors.Select(e => e.Description));
            throw new InvalidOperationException($"Erreur lors de la création : {error}");
        }
        return new()
        {
            Username = register.Username,
        };
    }

    private string GenerateJwtToken(User user)
    {
        Claim[] claims =
        [
            new Claim(ClaimTypes.NameIdentifier, user.Id),
            new Claim(ClaimTypes.Name, user.UserName!),
            new Claim(ClaimTypes.Role, user.Role),
            new Claim("username", user.UserName!),
            new Claim("role", user.Role),
        ];
        SymmetricSecurityKey Key = new (
            Encoding.UTF8.GetBytes(configuration["Jwt:Key"]!)
        );
        SigningCredentials creds = new (Key, SecurityAlgorithms.HmacSha256);
        JwtSecurityToken token = new (
            claims: claims,
            expires: DateTime.UtcNow.AddDays(1),
            signingCredentials: creds
        );
        return new JwtSecurityTokenHandler().WriteToken(token);
    }
}