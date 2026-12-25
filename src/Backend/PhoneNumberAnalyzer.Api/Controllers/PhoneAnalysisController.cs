using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using PhoneNumberAnalyzer.Api.Contracts.PhoneAnalysis;
using PhoneNumberAnalyzer.Business.Dtos;
using PhoneNumberAnalyzer.Business.Interfaces;

namespace PhoneNumberAnalyzer.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public sealed class PhoneAnalysisController(
    IUserService userService,
    IPhoneAnalysisService phoneAnalysisService
) : ControllerBase
{
    private readonly IUserService _userService = userService;
    private readonly IPhoneAnalysisService _phoneAnalysisService =
        phoneAnalysisService ?? throw new ArgumentNullException(nameof(phoneAnalysisService));

    [HttpPost]
    [Authorize]
    public async Task<PhoneAnalysisResponse> PostAsync([FromBody] PhoneAnalysisRequest request)
    {
        var currentUser =
            await _userService.GetByIdAsync(User.GetUserId())
            ?? throw new InvalidOperationException("User not found!");
        var resultItems = await _phoneAnalysisService.AnalyzeAsync(request.Phones, currentUser.Id);
        return new PhoneAnalysisResponse(
            Items: resultItems,
            Summary: new PhoneAnalysisSummaryResponse(
                TotalCount: resultItems.Count,
                ValuableCount: resultItems.Count(i => i.MatchedPatterns.Count > 0),
                FengShuiElementStats: new(
                    MetalCount: resultItems.Count(i =>
                        i.FengShuiAnalysisResult?.Element == FengShuiFiveElement.Metal
                    ),
                    WoodCount: resultItems.Count(i =>
                        i.FengShuiAnalysisResult?.Element == FengShuiFiveElement.Wood
                    ),
                    WaterCount: resultItems.Count(i =>
                        i.FengShuiAnalysisResult?.Element == FengShuiFiveElement.Water
                    ),
                    FireCount: resultItems.Count(i =>
                        i.FengShuiAnalysisResult?.Element == FengShuiFiveElement.Fire
                    ),
                    EarthCount: resultItems.Count(i =>
                        i.FengShuiAnalysisResult?.Element == FengShuiFiveElement.Earth
                    )
                )
            )
        );
    }
}
