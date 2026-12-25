using System.Collections.Immutable;

namespace PhoneNumberAnalyzer.Api.Contracts.PhoneAnalysis;

public sealed record PhoneAnalysisRequest(ImmutableArray<string> Phones);
