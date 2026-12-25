using PhoneNumberAnalyzer.Business.Dtos;
using PhoneNumberAnalyzer.Data.Entities;

namespace PhoneNumberAnalyzer.Business.Mappers;

public static class NumberSegmentMapper
{
    public static NumberSegmentDetail ToDto(NumberSegment entity) =>
        new(StartAt: entity.StartAt, Length: entity.Length, IsReference: entity.IsReference);

    public static NumberSegment ToEntity(NumberSegmentDetail dto) =>
        new(dto.StartAt, dto.Length, dto.IsReference);
}
