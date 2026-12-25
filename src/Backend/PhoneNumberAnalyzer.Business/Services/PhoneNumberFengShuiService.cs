using PhoneNumberAnalyzer.Business.Constants;
using PhoneNumberAnalyzer.Business.Dtos;
using PhoneNumberAnalyzer.Business.Interfaces;

namespace PhoneNumberAnalyzer.Business.Services;

public class PhoneNumberFengShuiService : IPhoneNumberFengShuiService
{
    private static int SumOfDigits(int number)
    {
        int total = 0;
        while (number > 0)
        {
            total += number % 10;
            number /= 10;
        }
        return total;
    }

    private static int CalculateDigitSum(string phoneNumber)
    {
        if (string.IsNullOrWhiteSpace(phoneNumber))
            throw new ArgumentException("Phone number is required.", nameof(phoneNumber));

        var digits = phoneNumber.Where(char.IsDigit).Select(c => c - '0').ToArray();

        if (digits.Length == 0)
            throw new ArgumentException("Phone number must contain digits.", nameof(phoneNumber));

        int sum = digits.Sum();

        while (sum > 9)
            sum = SumOfDigits(sum);
        return sum;
    }

    public FengShuiAnalysisResult Calculate(string phoneNumber)
    {
        var digitSum = CalculateDigitSum(phoneNumber);
        var element = DigitElementMap.Get(digitSum);

        return new FengShuiAnalysisResult(
            DigitSum: digitSum,
            Element: element,
            ConflictingElements: [.. FiveElementRelations.GetConflicting(element)],
            CompatibleElements: [.. FiveElementRelations.GetCompatible(element)]
        );
    }
}
