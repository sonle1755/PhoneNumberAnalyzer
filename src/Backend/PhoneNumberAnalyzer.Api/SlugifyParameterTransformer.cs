using System.Text.RegularExpressions;

namespace PhoneNumberAnalyzer.Api;

public partial class SlugifyParameterTransformer : IOutboundParameterTransformer
{
    [GeneratedRegex("([a-z])([A-Z])")]
    private static partial Regex PascalCaseRegex();

    public string? TransformOutbound(object? value)
    {
        if (value == null)
            return null;

        return PascalCaseRegex().Replace(value.ToString()!, "$1-$2").ToLowerInvariant();
    }
}
