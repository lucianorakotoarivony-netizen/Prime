using api.Constants;

namespace api.Models.Entities.Users;

public static class UsersConstrains
{
    static readonly string[] roles = [UserRole.MANAGER, UserRole.VENDOR];
    static readonly string inRole = string.Join(", ", roles.Select(r => $"'{r}'"));

    public const string CK_USER_ROLE = "CK_user_role";

    private const string SQL_USER_ROLE_TEMPLATE = @"""Role"" IN ({inRole})";

    public static readonly string SQL_USER_ROLE = SQL_USER_ROLE_TEMPLATE.Replace("{inRole}", inRole, StringComparison.Ordinal);
}