using PhoneNumberAnalyzer.Business.Dtos;
using PhoneNumberAnalyzer.Data.Enums;

namespace PhoneNumberAnalyzer.Business.Interfaces;

public interface IPatternGroupService
{
    Task<PatternGroupDetail> AddAsync(
        string name,
        PatternGroupMatchMode matchMode,
        Guid templateId,
        Guid parentGroupId
    );

    Task<PatternGroupDetail> UpdateAsync(
        Guid templateId,
        Guid groupId,
        string name,
        PatternGroupMatchMode matchMode
    );

    Task DeleteAsync(Guid templateId, Guid groupId);
}
