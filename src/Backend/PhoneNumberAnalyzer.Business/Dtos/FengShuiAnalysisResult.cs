using System.Collections.Immutable;

namespace PhoneNumberAnalyzer.Business.Dtos;

public sealed record FengShuiAnalysisResult(
    int DigitSum,
    FengShuiFiveElement Element,
    ImmutableArray<FengShuiFiveElement> ConflictingElements,
    ImmutableArray<FengShuiFiveElement> CompatibleElements
);
