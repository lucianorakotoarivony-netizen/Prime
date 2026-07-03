using System.ComponentModel.DataAnnotations;

namespace api.Models.Dtos.ClientRevenue;
public class UpdateClientRevenueDto
{
    public int? ContractId { get; set; }

    [Range(0, double.MaxValue)]
    public decimal? CaHt { get; set; } = 0;

    [Range(0, double.MaxValue)]
    public decimal? CaWeb { get; set; } = 0;
}