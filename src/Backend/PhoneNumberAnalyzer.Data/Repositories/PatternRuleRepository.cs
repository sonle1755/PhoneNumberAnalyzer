using Microsoft.EntityFrameworkCore;
using PhoneNumberAnalyzer.Data.Entities;
using PhoneNumberAnalyzer.Data.Interfaces;

namespace PhoneNumberAnalyzer.Data.Repositories;

public class PatternRuleRepository(AppDbContext context) : IPatternRuleRepository
{
    private readonly AppDbContext _context = context;
    private readonly DbSet<PatternRule> _rules = context.Set<PatternRule>();

    public async Task<PatternRule> AddAsync(PatternRule rule)
    {
        await _rules.AddAsync(rule);
        await _context.SaveChangesAsync();
        return rule;
    }

    public async Task DeleteAsync(Guid ruleId)
    {
        var entity =
            await _rules.FindAsync(ruleId) ?? throw new NullReferenceException(nameof(ruleId));
        _rules.Remove(entity);
        await _context.SaveChangesAsync();
    }

    public async Task<PatternRule?> FindAsync(Guid templateId, Guid groupdId, Guid ruleId)
    {
        return await _rules.FirstOrDefaultAsync(r =>
            r.PatternTemplateId == templateId && r.GroupId == groupdId && r.Id == ruleId
        );
    }

    public async Task<PatternRule> UpdateAsync(PatternRule rule)
    {
        _rules.Update(rule);
        await _context.SaveChangesAsync();
        return rule;
    }
}
