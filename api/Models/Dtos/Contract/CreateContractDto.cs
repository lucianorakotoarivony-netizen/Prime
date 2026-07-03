using System.ComponentModel.DataAnnotations;

namespace api.Models.Dtos.Contract;

public class CreateContractDto
{
    [Required]
    [MaxLength(100)]
    public string ClientName { get; set; } = string.Empty;

    [Required]
    [DataType(DataType.Date)]
    public DateTime ContractDate { get; set; }

    // Seuils
    [Required]
    [Range(0, double.MaxValue)]
    public decimal Cat1Threshold1 { get; set; }

    [Required]
    [Range(0, double.MaxValue)]
    public decimal Cat1Threshold2 { get; set; }

    [Required]
    [Range(0, double.MaxValue)]
    public decimal Cat1Threshold3 { get; set; }

    // Taux
    [Required]
    [Range(0, double.MaxValue)]
    public decimal Cat1Rate1 { get; set; }

    [Required]
    [Range(0, double.MaxValue)]
    public decimal Cat1Rate2 { get; set; }

    [Required]
    [Range(0, double.MaxValue)]
    public decimal Cat1Rate3 { get; set; }

    [Required]
    [Range(0, double.MaxValue)]
    public decimal Cat1Rate4 { get; set; }

    [Required]
    [Range(0, double.MaxValue)]
    public decimal Cat2Rate { get; set; }
}