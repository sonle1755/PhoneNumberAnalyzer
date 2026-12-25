using PhoneNumberAnalyzer.Data.Enums;

namespace PhoneNumberAnalyzer.Data.Entities;

public sealed class PatternTemplate
{
    #region Fields
    private readonly List<PatternGroup> _groups = [];

    private readonly List<PatternRule> _rules = [];
    #endregion
    #region Constructor
    private PatternTemplate() { }

    public PatternTemplate(string name, int score, string description, User owner)
    {
        Name =
            name
            ?? throw new ArgumentNullException(
                nameof(name),
                "PatternTempalte Name cannot be null!"
            );
        Score = score;
        Description =
            description
            ?? throw new ArgumentNullException(
                nameof(description),
                "PatternTemplate Description cannot be null!"
            );
        Owner = owner;
        IsPublic = false;
        IsActive = true;
        CreatedAt = DateTimeOffset.UtcNow;
        DeletedAt = null;
        UpdatedAt = null;
    }

    #endregion

    #region Properties

    public Guid Id { get; }

    public string Name { get; private set; } = string.Empty;

    public int Score { get; private set; }

    public string Description { get; private set; } = string.Empty;

    public Guid OwnerId { get; }

    public User Owner { get; } = null!;

    public bool IsPublic { get; private set; }

    public bool IsActive { get; private set; }

    public DateTimeOffset CreatedAt { get; }

    public DateTimeOffset? DeletedAt { get; private set; }

    public DateTimeOffset? UpdatedAt { get; private set; }

    public IReadOnlyList<PatternGroup> Groups => _groups.AsReadOnly();

    public IReadOnlyList<PatternRule> Rules => _rules.AsReadOnly();

    public PatternGroup RootGroup =>
        _groups.SingleOrDefault(g => g.ParentId is null)
        ?? throw new InvalidOperationException($"Pattern Template #{Id} must have 1 root group!");
    #endregion

    #region Methods
    public PatternGroup AddRootGroup(string name, PatternGroupMatchMode matchOperator)
    {
        var newGroup = new PatternGroup(
            name: name,
            matchMode: matchOperator,
            patternTemplate: this,
            parentGroup: null
        );
        _groups.Clear();
        _groups.AddRange(newGroup);
        return newGroup;
    }

    public void Update(string name, int score, string description)
    {
        if (string.IsNullOrWhiteSpace(name))
        {
            throw new ArgumentException($"[{nameof(PatternTemplate)}] - Name cannot be empty!");
        }

        if (string.IsNullOrWhiteSpace(description))
        {
            throw new ArgumentException(
                $"[{nameof(PatternTemplate)}] - Description cannot be empty!"
            );
        }

        Name = name;
        Score = score;
        Description = description;
        UpdatedAt = DateTimeOffset.UtcNow;
    }

    public void Disable() => IsActive = false;

    public void MarkPrivate() => IsPublic = false;

    public void MarkPublic() => IsPublic = true;

    public void SoftDelete() => DeletedAt = DateTimeOffset.UtcNow;
    #endregion
}
