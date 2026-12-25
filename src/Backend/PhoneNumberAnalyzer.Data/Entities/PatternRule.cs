using System.Collections.Immutable;
using Microsoft.EntityFrameworkCore;
using PhoneNumberAnalyzer.Data.Enums;

namespace PhoneNumberAnalyzer.Data.Entities;

public sealed class PatternRule
{
    #region Fields
    private readonly List<NumberSegment> _numberSegments = [];
    #endregion

    #region Constructors
    private PatternRule() { }

    public PatternRule(
        string name,
        int offset,
        ImmutableArray<string> valueSet,
        ComparisonTarget comparisonTarget,
        ComparisonOperator comparisonOperator,
        ImmutableArray<NumberSegment> numberSegments,
        PatternGroup group
    )
    {
        Apply(name, offset, valueSet, comparisonTarget, comparisonOperator);
        GroupId = group.Id;
        PatternTemplateId = group.PatternTemplateId;
        _numberSegments = [.. numberSegments];
    }
    #endregion

    #region Properties
    public Guid Id { get; }

    public string Name { get; private set; } = string.Empty;

    public string[] ValueSet { get; private set; } = [];

    public IReadOnlyList<NumberSegment> NumberSegments => _numberSegments.AsReadOnly();

    public ComparisonTarget ComparisonTarget { get; private set; }

    public ComparisonOperator ComparisonOperator { get; private set; }

    public int Offset { get; private set; }
    #endregion

    #region Relationships
    public Guid GroupId { get; }
    public PatternGroup Group { get; } = null!;

    public Guid PatternTemplateId { get; }
    public PatternTemplate PatternTemplate { get; } = null!;
    #endregion

    #region Methods
    public void Update(
        string name,
        int offset,
        ImmutableArray<string> valueSet,
        ComparisonTarget comparisonTarget,
        ComparisonOperator comparisonOperator,
        ImmutableArray<NumberSegment> numberSegments
    )
    {
        Apply(name, offset, valueSet, comparisonTarget, comparisonOperator);
        SetNumberSegments(numberSegments);
    }

    private void SetNumberSegments(ImmutableArray<NumberSegment> numberSegments)
    {
        _numberSegments.Clear();
        _numberSegments.AddRange(numberSegments);
    }

    private void Apply(
        string name,
        int offset,
        ImmutableArray<string> valueSet,
        ComparisonTarget comparisonTarget,
        ComparisonOperator comparisonOperator
    )
    {
        if (string.IsNullOrWhiteSpace(name))
        {
            throw new ArgumentException($"[{nameof(Type)}] - Name cannot be empty!", nameof(name));
        }

        Name = name.Trim();
        ValueSet = [.. valueSet];
        ComparisonTarget = comparisonTarget;
        ComparisonOperator = comparisonOperator;
        Offset = offset;
    }
    #endregion
}

[Owned]
public sealed class NumberSegment(int startAt, int length, bool isReference)
{
    public int StartAt { get; set; } = startAt;

    public int Length { get; set; } = length;

    public bool IsReference { get; set; } = isReference;
}
