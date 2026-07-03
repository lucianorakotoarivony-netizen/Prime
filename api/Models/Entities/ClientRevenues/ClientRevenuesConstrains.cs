namespace api.Models.Entities.ClientRevenues;

public static class ClientRevenueConstrains
{
    public const string CK_CA_HT_POSITIVE = "CK_ClientRevenue_CaHt_Positive";
    public const string CK_CA_WEB_POSITIVE = "CK_ClientRevenue_CaWeb_Positive";

    public const string SQL_CA_HT_POSITIVE = @"""CaHt"" >= 0";
    public const string SQL_CA_WEB_POSITIVE = @"""CaWeb"" >= 0";
}