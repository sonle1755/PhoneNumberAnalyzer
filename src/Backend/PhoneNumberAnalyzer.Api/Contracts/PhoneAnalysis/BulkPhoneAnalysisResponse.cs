using PhoneNumberAnalyzer.Business.Dtos;

namespace PhoneNumberAnalyzer.Api.Contracts.PhoneAnalysis;

public sealed record PhoneAnalysisResponse(
    IReadOnlyList<PhoneAnalysisResult> Items,
    PhoneAnalysisSummaryResponse Summary
);

public sealed record PhoneAnalysisSummaryResponse(
    int TotalCount,
    int ValuableCount,
    FengShuiElementStatsResponse FengShuiElementStats
);

public sealed record FengShuiElementStatsResponse(
    int MetalCount,
    int WoodCount,
    int WaterCount,
    int FireCount,
    int EarthCount
);
