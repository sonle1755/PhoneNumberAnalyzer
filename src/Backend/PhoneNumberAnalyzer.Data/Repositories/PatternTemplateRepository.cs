using System.Collections.Immutable;
using Microsoft.EntityFrameworkCore;
using PhoneNumberAnalyzer.Data.Entities;
using PhoneNumberAnalyzer.Data.Interfaces;

namespace PhoneNumberAnalyzer.Data.Repositories;

public class PatternTemplateRepository(AppDbContext db) : IPatternTemplateRepository
{
    private readonly AppDbContext _db = db;

    public async Task<IReadOnlyList<PatternTemplate>> FindAsync(
        Guid? userId = null,
        CancellationToken cancellationToken = default
    )
    {
        var query = _db.PatternTemplates.AsNoTracking().Where(pt => pt.DeletedAt == null);

        if (userId is null)
        {
            query = query.Where(pt => pt.IsPublic);
        }
        else
        {
            query = query.Where(pt => pt.OwnerId == userId || pt.IsPublic);
        }

        return await query
            .OrderBy(pt => pt.Score)
            .Include(pt => pt.Groups)
            .Include(pt => pt.Rules)
            .Include(pt => pt.Owner)
            .ToListAsync(cancellationToken);
    }

    public async Task<PatternTemplate?> GetByIdAsync(Guid patternTemplateId)
    {
        return await _db
            .PatternTemplates.Where(pt => pt.Id == patternTemplateId)
            .Include(pt => pt.Groups)
            .Include(pt => pt.Rules)
            .Include(pt => pt.Owner)
            .FirstOrDefaultAsync();
    }

    public async Task AddAsync(PatternTemplate entity)
    {
        await _db.PatternTemplates.AddAsync(entity);
        await _db.SaveChangesAsync();
    }

    public async Task SaveChangesAsync()
    {
        await _db.SaveChangesAsync();
    }

    public async Task<ImmutableArray<PatternTemplate>> GetAccessibleAsync(Guid userId)
    {
        var templates = await _db
            .PatternTemplates.Where(t => t.DeletedAt == null && (t.OwnerId == userId || t.IsPublic))
            .Include(t => t.Groups)
            .Include(g => g.Rules)
            .Include(pt => pt.Owner)
            .ToListAsync();

        return [.. templates];
    }

    public async Task<ImmutableArray<PatternTemplate>> GetPublicAsync()
    {
        var templates = await _db
            .PatternTemplates.Where(t => t.DeletedAt == null && t.IsPublic)
            .Include(pt => pt.Groups)
            .Include(pt => pt.Rules)
            .Include(pt => pt.Owner)
            .ToListAsync();

        return [.. templates];
    }

    public async Task DeleteGroupAsync(Guid patternTemplateId, Guid groupId)
    {
        var group =
            await _db.PatternGroups.SingleOrDefaultAsync(g =>
                g.Id == groupId && g.PatternTemplateId == patternTemplateId
            ) ?? throw new InvalidOperationException("Group not found!");

        _db.PatternGroups.Remove(group);
        await _db.SaveChangesAsync();
    }

    public async Task DeleteRuleAsync(Guid patternTemplateId, Guid groupId, Guid ruleId)
    {
        var rule =
            await _db.PatternRules.SingleOrDefaultAsync(r =>
                r.Id == ruleId && r.GroupId == groupId && r.PatternTemplateId == patternTemplateId
            ) ?? throw new InvalidOperationException("Rule not found!");

        _db.PatternRules.Remove(rule);
        await _db.SaveChangesAsync();
    }

    // public async Task Update
}
