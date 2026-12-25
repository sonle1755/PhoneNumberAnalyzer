using PhoneNumberAnalyzer.Business.Dtos;
using PhoneNumberAnalyzer.Data.Entities;

namespace PhoneNumberAnalyzer.Business.Mappers;

public static class PatternTemplateMapper
{
    public static PatternTemplateSummary ToSummaryDto(PatternTemplate entity)
    {
        return new(
            Id: entity.Id,
            Name: entity.Name,
            Description: entity.Description,
            Score: entity.Score,
            GroupCount: entity.Groups.Count,
            RuleCount: entity.Rules.Count,
            IsPublic: entity.IsPublic,
            IsActive: entity.IsActive,
            OwnerId: entity.OwnerId,
            OwnerName: entity.Owner.FullName
        );
    }

    public static PatternTemplateDetail ToDetailDto(PatternTemplate entity) =>
        new(
            Id: entity.Id,
            Name: entity.Name,
            Description: entity.Description,
            Score: entity.Score,
            IsPublic: entity.IsPublic,
            IsActive: entity.IsActive,
            OwnerId: entity.OwnerId,
            OwnerName: entity.Owner.LastName,
            Rules: [.. entity.Groups.SelectMany(g => g.Rules.Select(PatternRuleMapper.ToDto))],
            Groups: [.. entity.Groups.Select(PatternGroupMapper.ToDto)]
        );

    public static PatternTemplateDefinition ToDefinition(PatternTemplate entity) =>
        new(
            Id: entity.Id,
            Name: entity.Name,
            Score: entity.Score,
            Description: entity.Description,
            Owner: UserMapper.ToLookupItem(entity.Owner)
        );
}
