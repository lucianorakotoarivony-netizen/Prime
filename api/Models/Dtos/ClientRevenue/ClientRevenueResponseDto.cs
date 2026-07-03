
namespace api.Models.Dtos.ClientRevenue;

public class ClientRevenueResponseDto
{
    public int Id { get; set; }
    public int ContractId { get; set; }
    public string ClientName { get; set; } = string.Empty;
    public bool IsActive { get; set; } = true;
    public decimal CaHt { get; set; }
    public decimal CaWeb { get; set; }
    public string CreatedBy { get; set; } = string.Empty;
}