using PhoneNumberAnalyzer.Data.Entities;

namespace PhoneNumberAnalyzer.Data.Interfaces;

public interface IPatternRuleRepository
{
    Task<PatternRule?> FindAsync(Guid templateId, Guid groupId, Guid ruleId);

    Task<PatternRule> AddAsync(PatternRule rule);

    Task<PatternRule> UpdateAsync(PatternRule rule);

    Task DeleteAsync(Guid ruleId);
}
