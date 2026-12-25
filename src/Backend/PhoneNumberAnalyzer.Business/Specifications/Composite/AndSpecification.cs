namespace PhoneNumberAnalyzer.Business.Specifications.Composite;

public sealed class AllSpecification(IReadOnlyCollection<ISpecification> children) : ISpecification
{
    private readonly IReadOnlyCollection<ISpecification> _children = children;

    public bool IsSatisfiedBy(string digits) => _children.All(c => c.IsSatisfiedBy(digits));
}
