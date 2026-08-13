namespace api.Models.Dtos.Primes;

public class PrimeResponseDto
{
    public int Id {get; set;}
    public int ContractId { get; set; }
    public int ClientRevenueId { get; set;}
    public decimal PrimeCat1 { get; set; }
    public string ClientName { get; set; } = null!;
    public decimal PrimeCat2 { get; set; }
    public decimal TotalPrime { get; set; }
}