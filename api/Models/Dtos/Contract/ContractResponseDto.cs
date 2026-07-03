
namespace api.Models.Dtos.Contract;

public class ContractResponseDto
{
    public int Id { get; set; }
    public string ClientName { get; set; } = string.Empty;
    public DateTime ContractDate { get; set;}
    public string CreatedBy { get; set; } = string.Empty;
    public bool IsActive { get; set; } = true;

    public decimal Cat1Threshold1 { get; set; }
    public decimal Cat1Threshold2 { get; set; }
    public decimal Cat1Threshold3 { get; set; }

    public decimal Cat1Rate1 { get; set; }
    public decimal Cat1Rate2 { get; set; }
    public decimal Cat1Rate3 { get; set; }
    public decimal Cat1Rate4 { get; set; }
    public decimal Cat2Rate { get; set; }
}