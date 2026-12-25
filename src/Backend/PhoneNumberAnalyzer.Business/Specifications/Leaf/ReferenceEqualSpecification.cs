using System.Collections.Immutable;
using PhoneNumberAnalyzer.Data.Entities;

namespace PhoneNumberAnalyzer.Business.Specifications.Leaf;

public sealed class ReferenceSpecification(
    ImmutableArray<NumberSegment> targets,
    NumberSegment reference,
    bool isEqual,
    int offset
) : ISpecification
{
    private readonly ImmutableArray<NumberSegment> _srcSegments = targets;
    private readonly NumberSegment _reference = reference;
    private readonly bool _isEqual = isEqual;
    private readonly int _offset = offset;

    public bool IsSatisfiedBy(string digits) =>
        (_isEqual, _offset) switch
        {
            (true, 0) => _srcSegments.All(t =>
                digits.Substring(t.StartAt, t.Length)
                == digits.Substring(_reference.StartAt, _reference.Length)
            ),
            (false, 0) => _srcSegments.All(t =>
                digits.Substring(t.StartAt, t.Length)
                != digits.Substring(_reference.StartAt, _reference.Length)
            ),
            (false, not 0) => _srcSegments.All(t =>
                int.Parse(digits.Substring(t.StartAt, t.Length))
                    - int.Parse(digits.Substring(_reference.StartAt, _reference.Length))
                == _offset
            ),
            _ => throw new ArgumentOutOfRangeException("Unhandled cases!"),
        };
}
