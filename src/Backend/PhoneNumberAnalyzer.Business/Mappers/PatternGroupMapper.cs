using PhoneNumberAnalyzer.Business.Dtos;
using PhoneNumberAnalyzer.Data.Entities;

namespace PhoneNumberAnalyzer.Business.Mappers;

public static class PatternGroupMapper
{
    public static PatternGroupDetail ToDto(PatternGroup entity)
    {
        return new(
            Id: entity.Id,
            Name: entity.Name,
            MatchMode: entity.MatchMode,
            ParentId: entity.ParentId
        );
    }
}
