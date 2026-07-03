using System.ComponentModel.DataAnnotations;

namespace api.Models.Dtos.Contract;

public class UpdateContractDto
{
    [MaxLength(100)]
    public string? ClientName { get; set; }

    [DataType(DataType.Date)]
    public DateTime? ContractDate { get; set; }

    [Range(0, double.MaxValue)]
    public decimal? Cat1Threshold1 { get; set; }

    [Range(0, double.MaxValue)]
    public decimal? Cat1Threshold2 { get; set; }

    [Range(0, double.MaxValue)]
    public decimal? Cat1Threshold3 { get; set; }

    [Range(0, double.MaxValue)]
    public decimal? Cat1Rate1 { get; set; }

    [Range(0, double.MaxValue)]
    public decimal? Cat1Rate2 { get; set; }

    [Range(0, double.MaxValue)]
    public decimal? Cat1Rate3 { get; set; }

    [Range(0, double.MaxValue)]
    public decimal? Cat1Rate4 { get; set; }

    [Range(0, double.MaxValue)]
    public decimal? Cat2Rate { get; set; }
}