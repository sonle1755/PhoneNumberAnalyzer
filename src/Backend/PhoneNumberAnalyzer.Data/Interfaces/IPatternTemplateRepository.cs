using System.Collections.Immutable;
using PhoneNumberAnalyzer.Data.Entities;

namespace PhoneNumberAnalyzer.Data.Interfaces;

public interface IPatternTemplateRepository
{
    Task<ImmutableArray<PatternTemplate>> GetAccessibleAsync(Guid userId);

    Task<ImmutableArray<PatternTemplate>> GetPublicAsync();

    Task<IReadOnlyList<PatternTemplate>> FindAsync(
        Guid? userId = null,
        CancellationToken cancellationToken = default
    );

    Task<PatternTemplate?> GetByIdAsync(Guid patternTemplateId);

    Task AddAsync(PatternTemplate entity);

    Task SaveChangesAsync();

    Task DeleteGroupAsync(Guid patternTemplateId, Guid groupId);

    Task DeleteRuleAsync(Guid patternTemplateId, Guid groupId, Guid ruleId);
}
