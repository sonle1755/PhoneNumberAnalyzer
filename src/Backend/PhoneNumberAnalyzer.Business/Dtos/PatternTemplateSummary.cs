namespace PhoneNumberAnalyzer.Business.Dtos;

public sealed record PatternTemplateSummary(
    Guid Id,
    string Name,
    string Description,
    int Score,
    int GroupCount,
    int RuleCount,
    bool IsPublic,
    bool IsActive,
    Guid OwnerId,
    string OwnerName
);
