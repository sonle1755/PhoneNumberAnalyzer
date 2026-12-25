using PhoneNumberAnalyzer.Data.Enums;

namespace PhoneNumberAnalyzer.Api.Contracts.PatternTemplate;

public sealed record UpdatePatternGroupRequest(string Name, PatternGroupMatchMode MatchMode);
