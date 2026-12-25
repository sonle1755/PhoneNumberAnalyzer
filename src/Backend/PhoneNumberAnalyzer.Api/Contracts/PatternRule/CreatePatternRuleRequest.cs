using System.Collections.Immutable;
using PhoneNumberAnalyzer.Business.Dtos;

namespace PhoneNumberAnalyzer.Api.Contracts.PatternRule;

public sealed record CreatePatternRuleRequest(
    string Name,
    int Offset,
    RuleType Type,
    ImmutableArray<string> ValueSet,
    ImmutableArray<NumberSegmentDetail> NumberSegments
);
