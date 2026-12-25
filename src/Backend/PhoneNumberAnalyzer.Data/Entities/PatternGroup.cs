using System.Collections.Immutable;
using PhoneNumberAnalyzer.Data.Enums;

namespace PhoneNumberAnalyzer.Data.Entities;

public class PatternGroup
{
    #region Fields
    private readonly List<PatternGroup> _childGroups = [];
    public IReadOnlyList<PatternGroup> ChildGroups => _childGroups.AsReadOnly();

    private readonly List<PatternRule> _rules = [];
    public ICollection<PatternRule> Rules => _rules.AsReadOnly();
    #endregion

    #region Constructors
    private PatternGroup() { }

    public PatternGroup(
        string name,
        PatternGroupMatchMode matchMode,
        PatternTemplate patternTemplate,
        PatternGroup? parentGroup
    )
    {
        if (string.IsNullOrWhiteSpace(name))
        {
            throw new ArgumentException($"[{nameof(PatternGroup)}] - Name cannot be empty!");
        }
        Name = name;
        MatchMode = matchMode;
        PatternTemplateId = patternTemplate.Id;
        ParentId = parentGroup?.Id;
        _childGroups = [];
        _rules = [];
    }
    #endregion

    #region Properties
    public Guid Id { get; }

    public string Name { get; private set; } = string.Empty;

    public PatternGroupMatchMode MatchMode { get; set; }

    public Guid? ParentId { get; private set; }
    public PatternGroup? ParentGroup { get; private set; }

    public Guid PatternTemplateId { get; }
    public PatternTemplate PatternTemplate { get; } = null!;
    #endregion

    #region Methods

    internal void AppendChildGroup(PatternGroup childGroup) => _childGroups.Add(childGroup);

    internal void RemoveChildGroup(PatternGroup childGroup) => _childGroups.Remove(childGroup);

    internal void RemoveRule(PatternRule rule) => _rules.Remove(rule);

    internal void MoveToGroup(PatternGroup newParentGroup)
    {
        if (ParentId is null)
        {
            throw new InvalidOperationException(
                $"[{nameof(PatternGroup)}: Cannot move root group!]"
            );
        }
        else if (ParentId != newParentGroup.Id)
        {
            ParentId = newParentGroup.Id;
            ParentGroup = newParentGroup;
        }
    }

    public void Update(string name, PatternGroupMatchMode matchOperator)
    {
        if (string.IsNullOrWhiteSpace(name))
        {
            throw new ArgumentException($"[{nameof(PatternGroup)}] - Name cannot be empty!");
        }

        Name = name.Trim();
        MatchMode = matchOperator;
    }

    internal void AddRule(PatternRule rule) => _rules.Add(rule);
    #endregion
}
