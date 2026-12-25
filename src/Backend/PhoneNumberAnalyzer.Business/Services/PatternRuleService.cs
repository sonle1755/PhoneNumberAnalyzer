using System.Collections.Immutable;
using PhoneNumberAnalyzer.Business.Dtos;
using PhoneNumberAnalyzer.Business.Interfaces;
using PhoneNumberAnalyzer.Business.Mappers;
using PhoneNumberAnalyzer.Data.Entities;
using PhoneNumberAnalyzer.Data.Enums;
using PhoneNumberAnalyzer.Data.Interfaces;

namespace PhoneNumberAnalyzer.Business.Services;

public class PatternRuleService(
    IPatternRuleRepository ruleRepository,
    IPatternGroupRepository groupRepository
) : IPatternRuleService
{
    private readonly IPatternRuleRepository _ruleRepository = ruleRepository;
    private readonly IPatternGroupRepository _groupRepository = groupRepository;

    public async Task<PatternRuleDetail> AddAsync(
        Guid templateId,
        Guid groupId,
        string name,
        int offset,
        ImmutableArray<string> valueSet,
        ComparisonTarget comparisonTarget,
        ComparisonOperator comparisonOperator,
        ImmutableArray<NumberSegmentDetail> numberSegments
    )
    {
        var group =
            await _groupRepository.GetByIdAsync(groupId)
            ?? throw new NullReferenceException(nameof(groupId));
        if (group.PatternTemplateId != templateId)
        {
            throw new NullReferenceException(nameof(groupId));
        }

        var rule = await _ruleRepository.AddAsync(
            new PatternRule(
                name,
                offset,
                valueSet,
                comparisonTarget,
                comparisonOperator,
                [.. numberSegments.Select(NumberSegmentMapper.ToEntity)],
                group
            )
        );
        return PatternRuleMapper.ToDto(rule);
    }

    public async Task DeleteAsync(Guid templateId, Guid groupId, Guid ruleId)
    {
        var rule =
            await _ruleRepository.FindAsync(templateId, groupId, ruleId)
            ?? throw new NullReferenceException(nameof(ruleId));
        await _ruleRepository.DeleteAsync(rule.Id);
    }

    public async Task<PatternRuleDetail> UpdateAsync(
        Guid templateId,
        Guid groupId,
        Guid ruleId,
        string name,
        int offset,
        ImmutableArray<string> valueSet,
        ComparisonTarget comparisonTarget,
        ComparisonOperator comparisonOperator,
        ImmutableArray<NumberSegmentDetail> numberSegments
    )
    {
        var rule =
            await _ruleRepository.FindAsync(templateId, groupId, ruleId)
            ?? throw new NullReferenceException(nameof(ruleId));
        rule.Update(
            name,
            offset,
            valueSet,
            comparisonTarget,
            comparisonOperator,
            [.. numberSegments.Select(NumberSegmentMapper.ToEntity)]
        );
        await _ruleRepository.UpdateAsync(rule);
        return PatternRuleMapper.ToDto(rule);
    }
}
