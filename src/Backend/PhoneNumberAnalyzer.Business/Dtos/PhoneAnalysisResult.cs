namespace PhoneNumberAnalyzer.Business.Dtos;

public sealed record PhoneAnalysisResult(
    int TotalScore,
    string? Normalized,
    bool IsValidPhoneNumber,
    IReadOnlyList<string> Original,
    FengShuiAnalysisResult? FengShuiAnalysisResult,
    IReadOnlyList<PatternTemplateDefinition> MatchedPatterns
);
