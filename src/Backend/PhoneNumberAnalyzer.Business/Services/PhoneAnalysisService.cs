using System.Text.RegularExpressions;
using PhoneNumberAnalyzer.Business.Dtos;
using PhoneNumberAnalyzer.Business.Interfaces;
using PhoneNumberAnalyzer.Business.Mappers;
using PhoneNumberAnalyzer.Data.Entities;
using PhoneNumberAnalyzer.Data.Interfaces;

namespace PhoneNumberAnalyzer.Business.Services;

public partial class PhoneAnalysisService(
    IPhoneNumberFengShuiService fengShuiService,
    IPatternTemplateRepository patternTemplateRepository,
    IPatternSpecificationCache patternSpecCache
) : IPhoneAnalysisService
{
    [GeneratedRegex(@"^0[35789]\d{8}$")]
    private static partial Regex VnMobileRegex();

    private readonly IPhoneNumberFengShuiService _fengShuiService = fengShuiService;
    private readonly IPatternTemplateRepository _patternTemplateRepository =
        patternTemplateRepository;
    private readonly IPatternSpecificationCache _patternSpecCache = patternSpecCache;

    private static string? NormalizePhoneNumber(string input)
    {
        if (string.IsNullOrWhiteSpace(input))
            return null;

        var digits = new string([.. input.Where(c => char.IsDigit(c) || c == '+')]);

        if (digits.StartsWith("+84"))
            digits = "0" + digits[3..];
        else if (digits.StartsWith("84") && digits.Length == 11)
            digits = "0" + digits[2..];

        return VnMobileRegex().IsMatch(digits) ? digits : null;
    }

    public IReadOnlyList<PatternTemplateDefinition> FindMatchingPatterns(
        string normalizedPhone,
        IReadOnlyList<PatternTemplate> patternTemplates
    )
    {
        var matches = new List<PatternTemplateDefinition>();
        foreach (var template in patternTemplates)
        {
            var spec = _patternSpecCache.GetOrBuild(template); // cached after first build, until UpdatedAt changes

            if (spec.IsSatisfiedBy(normalizedPhone))
            {
                matches.Add(PatternTemplateMapper.ToDefinition(template));
            }
        }
        return matches;
    }

    public async Task<IReadOnlyList<PhoneAnalysisResult>> AnalyzeAsync(
        IReadOnlyList<string> rawPhones,
        Guid? userId = null,
        CancellationToken cancellationToken = default
    )
    {
        var result = new List<PhoneAnalysisResult>();
        ArgumentNullException.ThrowIfNull(rawPhones);
        if (rawPhones.Count == 0)
        {
            return result;
        }

        var rawPhonesByNormalized = rawPhones.Distinct().ToDictionary(p => p, NormalizePhoneNumber);
        var patternTemplates = await _patternTemplateRepository.FindAsync(
            userId,
            cancellationToken
        );

        foreach (var group in rawPhonesByNormalized.GroupBy(r => r.Value))
        {
            var normalizedPhone = group.Key;
            if (normalizedPhone is not null)
            {
                var matchedPatterns = FindMatchingPatterns(normalizedPhone, patternTemplates);
                result.Add(
                    new PhoneAnalysisResult(
                        TotalScore: matchedPatterns.Sum(p => p.Score),
                        Normalized: normalizedPhone,
                        IsValidPhoneNumber: true,
                        Original: [.. group.Select(kvp => kvp.Key)],
                        FengShuiAnalysisResult: _fengShuiService.Calculate(normalizedPhone),
                        MatchedPatterns: matchedPatterns
                    )
                );
                continue;
            }

            result.AddRange(
                group.Select(kvp => new PhoneAnalysisResult(
                    TotalScore: 0,
                    Normalized: null,
                    IsValidPhoneNumber: false,
                    Original: [kvp.Key],
                    FengShuiAnalysisResult: null,
                    MatchedPatterns: []
                ))
            );
        }

        return
        [
            .. result
                .OrderByDescending(i => i.IsValidPhoneNumber)
                .ThenByDescending(i => i.TotalScore),
        ];
    }
}
