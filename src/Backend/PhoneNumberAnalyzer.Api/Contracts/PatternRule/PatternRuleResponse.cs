using System.Collections.Immutable;
using PhoneNumberAnalyzer.Business.Dtos;

namespace PhoneNumberAnalyzer.Api.Contracts.PatternRule;

public sealed record PatternRuleResponse(
    Guid Id,
    string Name,
    Guid GroupId,
    RuleType Type,
    int Offset,
    ImmutableArray<string> ValueSet,
    ImmutableArray<NumberSegmentDetail> NumberSegments
);
