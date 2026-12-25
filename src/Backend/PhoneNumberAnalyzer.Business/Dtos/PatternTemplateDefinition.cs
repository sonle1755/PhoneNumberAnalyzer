namespace PhoneNumberAnalyzer.Business.Dtos;

public sealed record PatternTemplateDefinition(
    Guid Id,
    string Name,
    int Score,
    string Description,
    LookupItem Owner
);
