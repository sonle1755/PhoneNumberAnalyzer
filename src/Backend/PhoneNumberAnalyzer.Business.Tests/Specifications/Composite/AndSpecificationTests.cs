using PhoneNumberAnalyzer.Business.Specifications;
using PhoneNumberAnalyzer.Business.Specifications.Composite;

namespace PhoneNumberAnalyzer.Business.Tests.Specifications.Composite;

public class AndSpecificationTests
{
    private sealed class StubSpecification : ISpecification
    {
        private readonly bool _result;
        public StubSpecification(bool result) => _result = result;
        public bool IsSatisfiedBy(string digits) => _result;
    }

    [Fact]
    public void IsSatisfiedBy_AllChildrenTrue_ReturnsTrue()
    {
        var spec = new AllSpecification(
        [
            new StubSpecification(true),
            new StubSpecification(true),
        ]);

        Assert.True(spec.IsSatisfiedBy("0912345678"));
    }

    [Fact]
    public void IsSatisfiedBy_OneChildFalse_ReturnsFalse()
    {
        var spec = new AllSpecification(
        [
            new StubSpecification(true),
            new StubSpecification(false),
        ]);

        Assert.False(spec.IsSatisfiedBy("0912345678"));
    }

    [Fact]
    public void IsSatisfiedBy_EmptyChildren_ReturnsTrue()
    {
        var spec = new AllSpecification([]);

        Assert.True(spec.IsSatisfiedBy("0912345678"));
    }

    [Fact]
    public void IsSatisfiedBy_NestedComposite_EvaluatesRecursively()
    {
        var inner = new AllSpecification([new StubSpecification(true)]);
        var outer = new AllSpecification([inner, new StubSpecification(true)]);

        Assert.True(outer.IsSatisfiedBy("0912345678"));
    }
}
