using api.Constants;
using Microsoft.AspNetCore.Identity;

namespace api.Models.Entities.Users;

public class User : IdentityUser
{
    public string Role {get; set;} = UserRole.VENDOR;
}