using System.Collections.Immutable;
using System.Diagnostics.CodeAnalysis;
using PhoneNumberAnalyzer.Business.Dtos;
using PhoneNumberAnalyzer.Business.Interfaces;
using PhoneNumberAnalyzer.Business.Mappers;
using PhoneNumberAnalyzer.Data.Entities;
using PhoneNumberAnalyzer.Data.Interfaces;

namespace PhoneNumberAnalyzer.Business.Services;

public class PatternTemplateService(
    [NotNull] IPatternTemplateRepository patternTemplateRepository,
    IUserRepository userRepository
) : IPatternTemplateService
{
    private readonly IPatternTemplateRepository _patternTemplateRepository =
        patternTemplateRepository;
    private readonly IUserRepository _userRepository = userRepository;

    public async Task<ImmutableArray<PatternTemplateSummary>> FindAsync(Guid? userId)
    {
        var templates = userId is null
            ? await _patternTemplateRepository.GetPublicAsync()
            : await _patternTemplateRepository.GetAccessibleAsync(userId.Value);
        return [.. templates.Select(PatternTemplateMapper.ToSummaryDto)];
    }

    public async Task<PatternTemplateDetail?> GetByIdAsync(Guid patternTemplateId)
    {
        var patternTemplate = await _patternTemplateRepository.GetByIdAsync(patternTemplateId);
        return patternTemplate != null ? PatternTemplateMapper.ToDetailDto(patternTemplate) : null;
    }

    public async Task<ImmutableArray<PatternTemplateDetail>> GetPublicAsync()
    {
        var patternTemplates = await _patternTemplateRepository.GetPublicAsync();
        return [.. patternTemplates.Select(PatternTemplateMapper.ToDetailDto)];
    }

    public async Task<ImmutableArray<PatternTemplateSummary>> GetAccessibleAsync(Guid userId)
    {
        var entities = await _patternTemplateRepository.GetAccessibleAsync(userId);
        return [.. entities.Select(PatternTemplateMapper.ToSummaryDto)];
    }

    public async Task<Guid> AddPatternTemplateAsync(
        Guid ownerId,
        string name,
        int score,
        string description
    )
    {
        var owner =
            await _userRepository.GetByIdAsync(ownerId) ?? throw new InvalidOperationException();
        var patternTemplate = new PatternTemplate(
            name: name,
            score: score,
            description: description,
            owner: owner
        );

        await _patternTemplateRepository.AddAsync(patternTemplate);

        return patternTemplate.Id;
    }

    public async Task UpdatePatternTemplateAsync(
        Guid patternTemplateId,
        string name,
        int score,
        string description
    )
    {
        var patternTemplate =
            await _patternTemplateRepository.GetByIdAsync(patternTemplateId)
            ?? throw new InvalidOperationException();

        patternTemplate.Update(name, score, description);
        await _patternTemplateRepository.SaveChangesAsync();
    }

    public async Task DisablePatternTemplateAsync(Guid patternTemplateId)
    {
        throw new NotImplementedException();
    }

    public async Task EnablePatternTemplateAsync(Guid patternTemplateId)
    {
        throw new NotImplementedException();
    }

    public async Task SoftPatternTemplateDeleteAsync(Guid patternTemplateId)
    {
        var patternTemplate =
            await _patternTemplateRepository.GetByIdAsync(patternTemplateId)
            ?? throw new InvalidOperationException();

        patternTemplate.SoftDelete();
        await _patternTemplateRepository.SaveChangesAsync();
    }
}
