using Microsoft.OpenApi;
using Swashbuckle.AspNetCore.SwaggerGen;

namespace PhoneNumberAnalyzer.Api.Filters;

public sealed class RequireNonNullablePropertiesFilter : ISchemaFilter
{
    public void Apply(IOpenApiSchema schema, SchemaFilterContext context) => Process(schema);

    private static void Process(IOpenApiSchema schema)
    {
        if (schema is not OpenApiSchema concrete)
            return;

        if (concrete.Properties is { Count: > 0 })
        {
            concrete.Required ??= new HashSet<string>();

            foreach (var (name, prop) in concrete.Properties)
            {
                if (!IsNullable(prop))
                    concrete.Required.Add(name);
            }
        }

        // Inline sub-schemas (a $ref one is an OpenApiSchemaReference, skipped by the cast above)
        foreach (var sub in concrete.AllOf ?? [])
            Process(sub);
    }

    private static bool IsNullable(IOpenApiSchema s) =>
        (s.Type.HasValue && s.Type.Value.HasFlag(JsonSchemaType.Null))
        || (s.OneOf?.Any(IsNullType) ?? false)
        || (s.AnyOf?.Any(IsNullType) ?? false);

    private static bool IsNullType(IOpenApiSchema s) => s.Type == JsonSchemaType.Null;
}
