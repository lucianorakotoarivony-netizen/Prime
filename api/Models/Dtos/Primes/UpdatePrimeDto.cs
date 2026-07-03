using System.ComponentModel.DataAnnotations;

namespace api.Models.Dtos.Prime;

public class UpdatePrimeDto
{
    public int ContractId { get; set;}

    public int ClientRevenueId { get; set; }

}