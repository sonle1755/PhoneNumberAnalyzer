using Microsoft.EntityFrameworkCore;
using PhoneNumberAnalyzer.Data.Entities;
using PhoneNumberAnalyzer.Data.Interfaces;

namespace PhoneNumberAnalyzer.Data.Repositories;

public class PatternGroupRepository(AppDbContext context) : IPatternGroupRepository
{
    private readonly AppDbContext _context = context;
    private readonly DbSet<PatternGroup> _groups = context.Set<PatternGroup>();

    public async Task<PatternGroup> AddAsync(PatternGroup group)
    {
        await _groups.AddAsync(group);
        await _context.SaveChangesAsync();
        return group;
    }

    public async Task DeleteAsync(Guid templateId, Guid groupId)
    {
        var group =
            await _groups.SingleOrDefaultAsync(g =>
                g.Id == groupId && g.PatternTemplateId == templateId
            ) ?? throw new NullReferenceException(nameof(groupId));
        _groups.Remove(group);
        await _context.SaveChangesAsync();
    }

    public async Task<PatternGroup?> FindAsync(Guid templateId, Guid groupId)
    {
        return await _groups.SingleOrDefaultAsync(g =>
            g.Id == groupId && g.PatternTemplateId == templateId
        );
    }

    public async Task<PatternGroup?> GetByIdAsync(Guid groupId)
    {
        return await _groups.AsNoTracking().SingleOrDefaultAsync(g => g.Id == groupId);
    }

    public async Task<PatternGroup> UpdateAsync(PatternGroup group)
    {
        _groups.Update(group);
        await _context.SaveChangesAsync();
        return group;
    }
}
