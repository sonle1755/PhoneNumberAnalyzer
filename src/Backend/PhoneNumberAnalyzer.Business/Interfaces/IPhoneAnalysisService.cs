using PhoneNumberAnalyzer.Business.Dtos;

namespace PhoneNumberAnalyzer.Business.Interfaces;

public interface IPhoneAnalysisService
{
    Task<IReadOnlyList<PhoneAnalysisResult>> AnalyzeAsync(
        IReadOnlyList<string> phones,
        Guid? userId = null,
        CancellationToken cancellationToken = default
    );
}
