namespace api.Models.Interface;

public interface IIdentifiable
{
    int Id { get; set; }
    bool IsActive { get; set; }
}