using System.ComponentModel.DataAnnotations;

namespace api.Models.Dtos.Primes;

public class CreatePrimeDto
{
    public int Id {get; set;}
    [Required]
    public int ContractId { get; set; }
    [Required]
    public int ClientRevenueId { get; set;}
}