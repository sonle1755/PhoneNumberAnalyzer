namespace PhoneNumberAnalyzer.Business.Specifications.Composite;

public sealed class AnySpecification(IReadOnlyCollection<ISpecification> children) : ISpecification
{
    private readonly IReadOnlyCollection<ISpecification> _children = children;

    public bool IsSatisfiedBy(string digits) => _children.Any(c => c.IsSatisfiedBy(digits));
}
