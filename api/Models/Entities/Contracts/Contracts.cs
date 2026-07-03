using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using api.Models.Entities.ClientRevenues;
using api.Models.Entities.Users;
using api.Models.Interface;


namespace api.Models.Entities.Contracts;

public class Contract: IIdentifiable
{

    [Key]
    public int Id {get; set;}

    [MaxLength(100)]
    public required string ClientName { get; set; }

    public DateTime ContractDate {get; set;}

    public required string CreatedById { get; set; }

    [ForeignKey(nameof(CreatedById))]
    public User? CreatedBy {get; set;}

    public bool IsActive {get; set;}

    [Column(TypeName = "decimal(12,2)")]
    public decimal Cat1Threshold1 { get; set; }

    [Column(TypeName = "decimal(12,2)")]
    public decimal Cat1Threshold2 { get; set; }

    [Column(TypeName = "decimal(12,2)")]
    public decimal Cat1Threshold3 { get; set; }

    [Column(TypeName = "decimal(5,2)")]
    public decimal Cat1Rate1 { get; set; }

    [Column(TypeName = "decimal(5,2)")]
    public decimal Cat1Rate2 { get; set; }

    [Column(TypeName = "decimal(5,2)")]
    public decimal Cat1Rate3 { get; set; }

    [Column(TypeName = "decimal(5,2)")]
    public decimal Cat1Rate4 { get; set; }

    [Column(TypeName = "decimal(5,2)")]
    public decimal Cat2Rate { get; set; }

    public virtual ICollection<ClientRevenue> Revenues {get; set;} = [];
}
