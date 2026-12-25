using System.Collections.Immutable;
using PhoneNumberAnalyzer.Api.Contracts.PatternGroup;
using PhoneNumberAnalyzer.Api.Contracts.PatternRule;

namespace PhoneNumberAnalyzer.Api.Contracts.PatternTemplate;

public sealed record PatternTemplateResponse(
    Guid Id,
    string Name,
    int Score,
    string Description,
    bool IsPublic,
    bool IsActive,
    SimpleDtoResponse Owner,
    ImmutableArray<PatternRuleResponse> Rules,
    ImmutableArray<PatternGroupResponse> Groups
);
