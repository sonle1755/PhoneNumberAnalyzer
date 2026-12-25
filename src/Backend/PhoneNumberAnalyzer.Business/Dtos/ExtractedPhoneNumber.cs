namespace PhoneNumberAnalyzer.Business.Dtos;

public sealed record ExtractedResult(string Original, string Normalized, bool IsValidPhoneNumber);
