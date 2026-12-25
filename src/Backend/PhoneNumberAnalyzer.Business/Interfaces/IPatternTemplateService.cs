using System.Collections.Immutable;
using PhoneNumberAnalyzer.Business.Dtos;

namespace PhoneNumberAnalyzer.Business.Interfaces;

public interface IPatternTemplateService
{
    Task<ImmutableArray<PatternTemplateSummary>> FindAsync(Guid? userId = null);

    Task<PatternTemplateDetail?> GetByIdAsync(Guid id);

    Task<Guid> AddPatternTemplateAsync(Guid ownerId, string name, int score, string description);

    Task UpdatePatternTemplateAsync(
        Guid patternTemplateId,
        string name,
        int score,
        string description
    );

    Task DisablePatternTemplateAsync(Guid patternTemplateId);

    Task EnablePatternTemplateAsync(Guid patternTemplateId);

    Task SoftPatternTemplateDeleteAsync(Guid patternTemplateId);
}
