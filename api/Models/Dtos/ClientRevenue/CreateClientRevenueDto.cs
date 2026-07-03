using System.ComponentModel.DataAnnotations;

namespace api.Models.Dtos.ClientRevenue;

public class CreateClientRevenueDto
{
    [Required]
    public int ContractId { get; set; }

    [Required]
    public int PrimeId { get; set; }

    [Required]
    [Range(0, double.MaxValue)]
    public decimal CaHt { get; set; } = 0;

    [Required]
    [Range(0, double.MaxValue)]
    public decimal CaWeb { get; set; } = 0;
}