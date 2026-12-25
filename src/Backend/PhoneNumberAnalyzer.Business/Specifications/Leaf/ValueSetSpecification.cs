using System.Collections.Immutable;
using PhoneNumberAnalyzer.Data.Entities;

namespace PhoneNumberAnalyzer.Business.Specifications.Leaf;

public sealed class ValueSetSpecification(
    ImmutableArray<NumberSegment> srcSegments,
    ImmutableArray<string> valueSet,
    bool blacklist
) : ISpecification
{
    private readonly ImmutableArray<NumberSegment> _srcSegments = srcSegments;
    private readonly HashSet<string> _valueSet = [.. valueSet];
    private readonly bool _blacklist = blacklist;

    public bool IsSatisfiedBy(string digits)
    {
        var ordered = _srcSegments.OrderBy(t => t.StartAt);
        var targetDigits = ordered.Select(p => digits.Substring(p.StartAt, p.Length));
        if (targetDigits is null)
            return false;

        var isMember = targetDigits.Any(td => _valueSet.Any(v => td.Contains(v)));
        return _blacklist ? !isMember : isMember;
    }
}
