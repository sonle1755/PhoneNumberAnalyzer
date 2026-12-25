using System.Collections.Immutable;
using PhoneNumberAnalyzer.Data.Enums;

namespace PhoneNumberAnalyzer.Business.Dtos;

public sealed record PatternTemplateDetail(
    Guid Id,
    string Name,
    string Description,
    int Score,
    bool IsPublic,
    bool IsActive,
    Guid OwnerId,
    string OwnerName,
    ImmutableArray<PatternRuleDetail> Rules,
    ImmutableArray<PatternGroupDetail> Groups
);

public sealed record PatternGroupDetail(
    Guid Id,
    string Name,
    PatternGroupMatchMode MatchMode,
    Guid? ParentId
);

public sealed record PatternRuleDetail(
    Guid Id,
    Guid GroupId,
    string Name,
    int Offset,
    ImmutableArray<string> ValueSet,
    ComparisonTarget ComparisonTarget,
    ComparisonOperator ComparisonOperator,
    ImmutableArray<NumberSegmentDetail> NumberSegments
);

public record NumberSegmentDetail(int StartAt, int Length, bool IsReference);
