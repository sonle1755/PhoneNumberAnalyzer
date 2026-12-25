using System.Collections.Immutable;
using PhoneNumberAnalyzer.Business.Dtos;
using PhoneNumberAnalyzer.Data.Enums;

namespace PhoneNumberAnalyzer.Business.Interfaces;

public interface IPatternRuleService
{
    Task<PatternRuleDetail> AddAsync(
        Guid templateId,
        Guid groupId,
        string name,
        int offset,
        ImmutableArray<string> valueSet,
        ComparisonTarget comparisonTarget,
        ComparisonOperator comparisonOperator,
        ImmutableArray<NumberSegmentDetail> numberSegments
    );

    Task<PatternRuleDetail> UpdateAsync(
        Guid templateId,
        Guid groupId,
        Guid ruleId,
        string name,
        int offset,
        ImmutableArray<string> valueSet,
        ComparisonTarget comparisonTarget,
        ComparisonOperator comparisonOperator,
        ImmutableArray<NumberSegmentDetail> numberSegments
    );

    Task DeleteAsync(Guid templateId, Guid groupId, Guid ruleId);
}
