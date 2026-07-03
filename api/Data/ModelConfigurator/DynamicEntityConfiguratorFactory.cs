using System.Reflection;

namespace api.Data.ModelConfigurator;

public static class DynamicEntityConfiguratorFactory
{
    public static IEntityConfigurator? CreateForEntity(Type entityType)
    {
        Type? configurationType = Assembly.GetExecutingAssembly().GetTypes()
                                .FirstOrDefault(t => t.BaseType != null
                                && t.BaseType.IsGenericType
                                && t.BaseType.GetGenericTypeDefinition() == typeof(BaseEntityConfigurator<>)
                                && t.BaseType.GetGenericArguments().Contains(entityType)
                                && !t.IsAbstract);
        if (configurationType == null)
        {
            return null;
        }
        return (IEntityConfigurator)Activator.CreateInstance(configurationType)!;
    }
}