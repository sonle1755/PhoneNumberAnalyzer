using PhoneNumberAnalyzer.Business.Dtos;
using PhoneNumberAnalyzer.Data.Entities;

namespace PhoneNumberAnalyzer.Business.Mappers;

public static class PatternRuleMapper
{
    public static PatternRuleDetail ToDto(PatternRule entity) =>
        new(
            Id: entity.Id,
            GroupId: entity.GroupId,
            Name: entity.Name,
            Offset: entity.Offset,
            ValueSet: [.. entity.ValueSet],
            ComparisonTarget: entity.ComparisonTarget,
            ComparisonOperator: entity.ComparisonOperator,
            NumberSegments: [.. entity.NumberSegments.Select(NumberSegmentMapper.ToDto)]
        );
}
