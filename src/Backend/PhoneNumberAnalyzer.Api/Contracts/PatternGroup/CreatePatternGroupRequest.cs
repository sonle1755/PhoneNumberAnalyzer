using PhoneNumberAnalyzer.Data.Enums;

namespace PhoneNumberAnalyzer.Api.Contracts.PatternGroup;

public sealed record CreatePatternGroupRequest(string Name, PatternGroupMatchMode MatchMode);
