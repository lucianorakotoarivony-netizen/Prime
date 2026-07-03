using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using api.Models.Entities.Contracts;
using api.Models.Entities.Users;
using api.Models.Interface;


namespace api.Models.Entities.ClientRevenues;

public class ClientRevenue: IIdentifiable
{
    [Key]
    public int Id {get; set;}
    public int ContractId {get; set;}
    [ForeignKey(nameof(ContractId))]
    public virtual Contract Contract {get; set;} = null!;
    [Column(TypeName = "decimal(12,2)")]
    [Range(0, double.MaxValue, ErrorMessage = "Le CA HT doit être positif.")]
    public required decimal CaHt { get; set; } = 0;

    public bool IsActive {get; set;}

    public required string CreatedById { get; set; }
    [ForeignKey(nameof(CreatedById))]
    public virtual User CreatedBy { get; set; } = null!;
    
    [Column(TypeName = "decimal(12,2)")]
    [Range(0, double.MaxValue, ErrorMessage = "Le CA Web doit être positif.")]
    public required decimal CaWeb { get; set; } = 0;
}