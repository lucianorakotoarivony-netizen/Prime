using System.ComponentModel.DataAnnotations.Schema;
using api.Models.Entities.Contracts;
using api.Models.Entities.ClientRevenues;
using System.ComponentModel.DataAnnotations;
using api.Models.Interface;

namespace api.Models.Entities.Primes;

public class Prime: IIdentifiable
{
    [Key]
    public int Id {get; set;}
    public required int ContractId { get; set; }
    [ForeignKey(nameof(ContractId))]
    public virtual Contract Contract { get; set; } = null!;
    public required int ClientRevenueId { get; set;}
    [ForeignKey(nameof(ClientRevenueId))]
    public virtual ClientRevenue ClientRevenue { get; set; } = null!;
    [Column(TypeName = "decimal(12,2)")]
    [Range(0, double.MaxValue)]
    public required decimal PrimeCat1 { get; set; }
    [Column(TypeName = "decimal(12,2)")]
    [Range(0, double.MaxValue)]
    public required decimal PrimeCat2 { get; set; }
    [Column(TypeName = "decimal(12,2)")]
    public decimal TotalPrime { get; set; }
    public bool IsActive { get; set; }
}