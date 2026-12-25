using PhoneNumberAnalyzer.Business.Dtos;

namespace PhoneNumberAnalyzer.Business.Constants;

public static class DigitElementMap
{
    private static readonly IReadOnlyDictionary<int, FengShuiFiveElement> Map = new Dictionary<
        int,
        FengShuiFiveElement
    >
    {
        [0] = FengShuiFiveElement.Earth,
        [1] = FengShuiFiveElement.Water,
        [2] = FengShuiFiveElement.Earth,
        [3] = FengShuiFiveElement.Wood,
        [4] = FengShuiFiveElement.Wood,
        [5] = FengShuiFiveElement.Earth,
        [6] = FengShuiFiveElement.Metal,
        [7] = FengShuiFiveElement.Metal,
        [8] = FengShuiFiveElement.Earth,
        [9] = FengShuiFiveElement.Fire,
    };

    public static FengShuiFiveElement Get(int digit) => Map[digit];
}
