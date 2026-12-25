using PhoneNumberAnalyzer.Data.Entities;

namespace PhoneNumberAnalyzer.Data.Interfaces;

public interface IPatternGroupRepository
{
    Task<PatternGroup?> FindAsync(Guid templateId, Guid groupId);

    Task<PatternGroup?> GetByIdAsync(Guid groupId);

    Task<PatternGroup> AddAsync(PatternGroup group);

    Task<PatternGroup> UpdateAsync(PatternGroup group);

    Task DeleteAsync(Guid templateId, Guid groupId);
}
