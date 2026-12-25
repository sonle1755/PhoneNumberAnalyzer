using System.Collections.Immutable;
using System.Diagnostics.CodeAnalysis;
using PhoneNumberAnalyzer.Business.Helpers;
using PhoneNumberAnalyzer.Data.Entities;

namespace PhoneNumberAnalyzer.Business.Specifications.Leaf;

/// <summary>
/// RuleType: GreaterThanPosition / LessThanPosition.
/// </summary>
public sealed class ComparePositionSpecification : ISpecification
{
    private readonly ImmutableArray<NumberSegment> _targets;
    private readonly NumberSegment _reference;
    private readonly bool _greaterThan;

    public ComparePositionSpecification(ImmutableArray<NumberSegment> targets,
                                        [NotNull] NumberSegment reference,
                                        bool greaterThan)
    {
        _targets = targets;
        _reference = reference;
        _greaterThan = greaterThan;
    }

    public bool IsSatisfiedBy(string digits) =>
        _targets.All(t =>
                _greaterThan
                    ? DigitHelper.DigitAt(digits, t.StartAt, t.Length) > DigitHelper.DigitAt(digits, _reference.StartAt, _reference.Length)
                    : DigitHelper.DigitAt(digits, t.StartAt, t.Length) < DigitHelper.DigitAt(digits, _reference.StartAt, _reference.Length));
}
