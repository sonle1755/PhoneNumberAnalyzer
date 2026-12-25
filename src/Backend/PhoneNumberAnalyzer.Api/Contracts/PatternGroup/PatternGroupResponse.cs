using PhoneNumberAnalyzer.Data.Enums;

namespace PhoneNumberAnalyzer.Api.Contracts.PatternGroup;

public sealed record PatternGroupResponse(
    Guid Id,
    string Name,
    PatternGroupMatchMode MatchMode,
    Guid? ParentId
);
