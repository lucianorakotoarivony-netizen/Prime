
namespace api.Models.Entities.Contracts;

public static class ContractConstrains
{
    public const string CK_RATES_POSITIVE = "CK_Contract_Rates_Positive";
    public const string CK_THRESHOLDS_POSITIVE = "CK_Contract_Thresholds_Positive";
    public const string CK_THRESHOLDS_INCREASING = "CK_Contract_Thresholds_Increasing";

    public const string SQL_RATES_POSITIVE = @"""Cat1Rate1"" >= 0 AND ""Cat1Rate2"" > 0 AND ""Cat1Rate3"" > 0 AND ""Cat1Rate4"" > 0 AND ""Cat2Rate"" >= 0";
    public const string SQL_THRESHOLDS_POSITIVE = @"""Cat1Threshold1"" >= 0 AND ""Cat1Threshold2"" >= 0 AND ""Cat1Threshold3"" >= 0";
    public const string SQL_THRESHOLDS_INCREASING = @"""Cat1Threshold1"" < ""Cat1Threshold2"" AND ""Cat1Threshold2"" < ""Cat1Threshold3""";
}