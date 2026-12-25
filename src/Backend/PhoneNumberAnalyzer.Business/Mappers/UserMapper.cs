using PhoneNumberAnalyzer.Business.Dtos;
using PhoneNumberAnalyzer.Data.Entities;

namespace PhoneNumberAnalyzer.Business.Mappers;

public static class UserMapper
{
    public static LookupItem ToLookupItem(User entity) => new(Id: entity.Id, Name: entity.FullName);
}
