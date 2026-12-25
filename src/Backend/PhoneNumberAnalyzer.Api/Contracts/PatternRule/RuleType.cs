namespace PhoneNumberAnalyzer.Api.Contracts.PatternRule;

public enum RuleType
{
    ReferenceEqual,
    ReferenceNotEqual,
    ReferenceGreater,
    ReferenceLess,

    ValueSetBlacklist,
    ValueSetWhitelist,
}
