using PhoneNumberAnalyzer.Business.Dtos;
using PhoneNumberAnalyzer.Business.Interfaces;
using PhoneNumberAnalyzer.Business.Mappers;
using PhoneNumberAnalyzer.Data.Entities;
using PhoneNumberAnalyzer.Data.Enums;
using PhoneNumberAnalyzer.Data.Interfaces;

namespace PhoneNumberAnalyzer.Business.Services;

public class PatternGroupService(
    IPatternGroupRepository groupRepository,
    IPatternTemplateRepository templateRepository
) : IPatternGroupService
{
    private readonly IPatternGroupRepository _groupRepository = groupRepository;
    private readonly IPatternTemplateRepository _templateRepository = templateRepository;

    public async Task<PatternGroupDetail> AddAsync(
        string name,
        PatternGroupMatchMode matchMode,
        Guid templateId,
        Guid parentGroupId
    )
    {
        var template =
            await _templateRepository.GetByIdAsync(templateId)
            ?? throw new NullReferenceException(nameof(templateId));
        var parent =
            await _groupRepository.GetByIdAsync(parentGroupId)
            ?? throw new NullReferenceException(nameof(parentGroupId));
        var group = await _groupRepository.AddAsync(
            new PatternGroup(name, matchMode, template, parent)
        );
        return PatternGroupMapper.ToDto(group);
    }

    public async Task DeleteAsync(Guid templateId, Guid groupId)
    {
        await _groupRepository.DeleteAsync(templateId, groupId);
    }

    public async Task<PatternGroupDetail> UpdateAsync(
        Guid templateId,
        Guid groupId,
        string name,
        PatternGroupMatchMode matchMode
    )
    {
        var group =
            await _groupRepository.FindAsync(templateId, groupId)
            ?? throw new NullReferenceException(nameof(groupId));
        group.Update(name, matchMode);
        await _groupRepository.UpdateAsync(group);
        return PatternGroupMapper.ToDto(group);
    }
}
