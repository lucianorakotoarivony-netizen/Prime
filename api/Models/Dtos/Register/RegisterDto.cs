using api.Constants;
namespace api.Models.Dtos.Register;

public class RegisterDto
{
    public string Username {get; set;} = string.Empty;
    public string Email {get; set;} = string.Empty;
    public string Role {get; set;} = UserRole.VENDOR;
    public string Password {get; set;} = string.Empty;
}