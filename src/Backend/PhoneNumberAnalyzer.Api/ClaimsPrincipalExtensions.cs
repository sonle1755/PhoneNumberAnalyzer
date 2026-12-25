using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;

namespace PhoneNumberAnalyzer.Api;

public static class ClaimsPrincipalExtensions
{
    public static Guid GetUserId(this ClaimsPrincipal principal)
    {
        var sub = principal.FindFirstValue(JwtRegisteredClaimNames.Sub);

        return Guid.TryParse(sub, out var id)
            ? id
            : throw new InvalidOperationException("User ID claim is missing or invalid!");
    }
}
