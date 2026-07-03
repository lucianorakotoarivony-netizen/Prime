namespace api.Models.Entities.Primes;

public static class PrimeConstrains
{
    public const string CK_PRIME_CAT1_POSITIVE = "CK_Prime_Cat1_Positive";
    public const string CK_PRIME_CAT2_POSITIVE = "CK_Prime_Cat2_Positive";
    public const string SQL_PRIME_CAT1_POSITIVE = @"""PrimeCat1"" >= 0";
    public const string SQL_PRIME_CAT2_POSITIVE = @"""PrimeCat2"" >= 0";
}