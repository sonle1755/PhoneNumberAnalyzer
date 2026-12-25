using PhoneNumberAnalyzer.Business.Dtos;

namespace PhoneNumberAnalyzer.Business.Interfaces;

public interface IPhoneNumberFengShuiService
{
    FengShuiAnalysisResult Calculate(string phoneNumber);
}
