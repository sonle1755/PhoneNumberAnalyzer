using System.Collections.Immutable;
using PhoneNumberAnalyzer.Business.Dtos;

namespace PhoneNumberAnalyzer.Business.Constants;

public static class FiveElementRelations
{
    // Generating cycle: Wood -> Fire -> Earth -> Metal -> Water -> Wood
    private static readonly IReadOnlyDictionary<
        FengShuiFiveElement,
        FengShuiFiveElement
    > Generates = new Dictionary<FengShuiFiveElement, FengShuiFiveElement>
    {
        [FengShuiFiveElement.Wood] = FengShuiFiveElement.Fire,
        [FengShuiFiveElement.Fire] = FengShuiFiveElement.Earth,
        [FengShuiFiveElement.Earth] = FengShuiFiveElement.Metal,
        [FengShuiFiveElement.Metal] = FengShuiFiveElement.Water,
        [FengShuiFiveElement.Water] = FengShuiFiveElement.Wood,
    };

    // Overcoming cycle: Wood -> Earth -> Water -> Fire -> Metal -> Wood
    private static readonly IReadOnlyDictionary<
        FengShuiFiveElement,
        FengShuiFiveElement
    > Overcomes = new Dictionary<FengShuiFiveElement, FengShuiFiveElement>
    {
        [FengShuiFiveElement.Wood] = FengShuiFiveElement.Earth,
        [FengShuiFiveElement.Earth] = FengShuiFiveElement.Water,
        [FengShuiFiveElement.Water] = FengShuiFiveElement.Fire,
        [FengShuiFiveElement.Fire] = FengShuiFiveElement.Metal,
        [FengShuiFiveElement.Metal] = FengShuiFiveElement.Wood,
    };

    // The element that generates the given one (Wood generates Fire)
    public static FengShuiFiveElement GeneratedBy(FengShuiFiveElement element) =>
        Generates.First(x => x.Value == element).Key;

    // The element that overcomes the given one (Water overcomes Fire)
    public static FengShuiFiveElement OvercomeBy(FengShuiFiveElement element) =>
        Overcomes.First(x => x.Value == element).Key;

    // The element the given one overcomes (Fire overcomes Metal)
    public static FengShuiFiveElement OvercomesTarget(FengShuiFiveElement element) =>
        Overcomes[element];

    public static ImmutableArray<FengShuiFiveElement> GetCompatible(FengShuiFiveElement element) =>
        [element, GeneratedBy(element)];

    public static ImmutableArray<FengShuiFiveElement> GetConflicting(FengShuiFiveElement element) =>
        [OvercomeBy(element), OvercomesTarget(element)];
}
