using System.Collections.Immutable;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using PhoneNumberAnalyzer.Api.Contracts.PatternGroup;
using PhoneNumberAnalyzer.Api.Contracts.PatternRule;
using PhoneNumberAnalyzer.Api.Contracts.PatternTemplate;
using PhoneNumberAnalyzer.Business.Dtos;
using PhoneNumberAnalyzer.Business.Interfaces;
using PhoneNumberAnalyzer.Data.Enums;

namespace PhoneNumberAnalyzer.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PatternTemplatesController(
    IPatternRuleService ruleService,
    IPatternGroupService groupService,
    IPatternTemplateService patternTemplateService,
    IUserService userService
) : ApiControllerBase
{
    private readonly IPatternRuleService _ruleService = ruleService;
    private readonly IPatternGroupService _groupService = groupService;
    private readonly IPatternTemplateService _patternTemplateService = patternTemplateService;
    private readonly IUserService _userService = userService;

    [HttpGet("[action]")]
    public async Task<ActionResult<ImmutableArray<PatternTemplateSummary>>> GetPublicAsync()
    {
        return await _patternTemplateService.FindAsync();
    }

    [HttpGet("[action]")]
    [Authorize]
    public async Task<ActionResult<ImmutableArray<PatternTemplateSummary>>> GetAccessibleAsync()
    {
        var currentUser =
            await _userService.GetByIdAsync(User.GetUserId())
            ?? throw new InvalidOperationException("User not found!");
        return await _patternTemplateService.FindAsync(currentUser.Id);
    }

    [HttpGet("{patternTemplateId:guid}")]
    [ProducesResponseType<PatternTemplateResponse>(StatusCodes.Status200OK)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<PatternTemplateResponse>> GetDetailByIdAsync(
        Guid patternTemplateId
    )
    {
        var dto = await _patternTemplateService.GetByIdAsync(patternTemplateId);
        return OrNotFound(dto != null ? ToPatternTemplateResponse(dto) : null);
    }

    [Authorize]
    [HttpPost]
    public async Task<Guid> PostAsync([FromBody] CreatePatternTemplateRequest request)
    {
        return await _patternTemplateService.AddPatternTemplateAsync(
            ownerId: User.GetUserId(),
            name: request.Name,
            score: request.Score,
            description: request.Description
        );
    }

    [HttpPut("{patternTemplateId:guid}")]
    [Authorize]
    public async Task PutAsync(
        Guid patternTemplateId,
        [FromBody] UpdatePatternTemplateRequest request
    )
    {
        await _patternTemplateService.UpdatePatternTemplateAsync(
            patternTemplateId: patternTemplateId,
            name: request.Name,
            score: request.Score,
            description: request.Description
        );
    }

    [HttpPut("[action]/{patternTemplateId:guid}")]
    [Authorize]
    public async Task DisableAsync(Guid patternTemplateId)
    {
        await _patternTemplateService.DisablePatternTemplateAsync(patternTemplateId);
    }

    [HttpPut("[action]/{patternTemplateId:guid}")]
    public async Task EnableAsync(Guid patternTemplateId)
    {
        await _patternTemplateService.EnablePatternTemplateAsync(patternTemplateId);
    }

    [HttpDelete("{patternTemplateId:guid}")]
    [Authorize]
    public async Task<IActionResult> DeleteAsync(Guid patternTemplateId)
    {
        await _patternTemplateService.SoftPatternTemplateDeleteAsync(patternTemplateId);
        return Ok();
    }

    [Authorize]
    [HttpPut("{patternTemplateId:guid}/groups/{groupId:guid}")]
    public async Task<ActionResult<PatternGroupResponse>> UpdateGroupAsync(
        Guid patternTemplateId,
        Guid groupId,
        [FromBody] UpdatePatternGroupRequest request
    )
    {
        var group = await _groupService.UpdateAsync(
            patternTemplateId,
            groupId,
            request.Name,
            request.MatchMode
        );
        return Ok(ToPatternGroupResponse(group));
    }

    [Authorize]
    [HttpDelete("{patternTemplateId:guid}/groups/{groupId:guid}")]
    public async Task<ActionResult<Guid>> DeleteGroupAsync(Guid patternTemplateId, Guid groupId)
    {
        await _groupService.DeleteAsync(patternTemplateId, groupId);
        return Ok(groupId);
    }

    [Authorize]
    [HttpPost("{patternTemplateId:guid}/groups/{groupId:guid}/childGroups")]
    public async Task<ActionResult<PatternGroupResponse>> AddChildGroupAsync(
        Guid patternTemplateId,
        Guid groupId,
        [FromBody] CreatePatternGroupRequest request
    )
    {
        var group = await _groupService.AddAsync(
            request.Name,
            request.MatchMode,
            patternTemplateId,
            groupId
        );
        return Ok(ToPatternGroupResponse(group));
    }

    [Authorize]
    [HttpPost("{patternTemplateId:guid}/groups/{groupId:guid}/rules")]
    public async Task<ActionResult<PatternRuleResponse>> AddRuleAsync(
        Guid patternTemplateId,
        Guid groupId,
        [FromBody] CreatePatternRuleRequest request
    )
    {
        var (comparisonTarget, comparisonOperator) = ToPatternRuleComparisonCondition(request.Type);
        var rule = await _ruleService.AddAsync(
            templateId: patternTemplateId,
            groupId: groupId,
            name: request.Name,
            offset: request.Offset,
            valueSet: request.ValueSet,
            comparisonTarget: comparisonTarget,
            comparisonOperator: comparisonOperator,
            numberSegments: request.NumberSegments
        );
        return Ok(ToPatternRuleResponse(rule));
    }

    [Authorize]
    [HttpPut("{patternTemplateId:guid}/groups/{groupId:guid}/rules/{ruleId:guid}")]
    public async Task<ActionResult<PatternRuleResponse>> UpdateRuleAsync(
        Guid patternTemplateId,
        Guid groupId,
        Guid ruleId,
        [FromBody] UpdatePatternRuleRequest request
    )
    {
        var (comparisonTarget, comparisonOperator) = ToPatternRuleComparisonCondition(request.Type);
        var rule = await _ruleService.UpdateAsync(
            templateId: patternTemplateId,
            groupId: groupId,
            ruleId: ruleId,
            name: request.Name,
            offset: request.Offset,
            valueSet: request.ValueSet,
            comparisonTarget: comparisonTarget,
            comparisonOperator: comparisonOperator,
            numberSegments: request.NumberSegments
        );
        return Ok(ToPatternRuleResponse(rule));
    }

    [Authorize]
    [HttpDelete("{patternTemplateId:guid}/{groupId:guid}/rules/{ruleId:guid}")]
    public async Task<ActionResult<Guid>> DeleteRuleAsync(
        Guid patternTemplateId,
        Guid groupId,
        Guid ruleId
    )
    {
        await _ruleService.DeleteAsync(patternTemplateId, groupId, ruleId);
        return Ok(ruleId);
    }

    private static PatternTemplateResponse ToPatternTemplateResponse(PatternTemplateDetail dto) =>
        new(
            Id: dto.Id,
            Name: dto.Name,
            Score: dto.Score,
            Description: dto.Description,
            IsPublic: dto.IsPublic,
            IsActive: dto.IsActive,
            Owner: new(Id: dto.OwnerId, dto.OwnerName),
            Rules: [.. dto.Rules.Select(ToPatternRuleResponse)],
            Groups: [.. dto.Groups.Select(ToPatternGroupResponse)]
        );

    private static PatternGroupResponse ToPatternGroupResponse(PatternGroupDetail dto) =>
        new(Id: dto.Id, Name: dto.Name, MatchMode: dto.MatchMode, ParentId: dto.ParentId);

    private static PatternRuleResponse ToPatternRuleResponse(PatternRuleDetail dto) =>
        new(
            Id: dto.Id,
            Name: dto.Name,
            GroupId: dto.GroupId,
            Type: ToRuleType(dto.ComparisonTarget, dto.ComparisonOperator),
            Offset: dto.Offset,
            ValueSet: dto.ValueSet,
            NumberSegments: dto.NumberSegments
        );

    private static RuleType ToRuleType(
        ComparisonTarget comparisonTarget,
        ComparisonOperator comparisonOperator
    )
    {
        return (comparisonTarget, comparisonOperator) switch
        {
            (ComparisonTarget.Reference, ComparisonOperator.Equal) => RuleType.ReferenceEqual,
            (ComparisonTarget.Reference, ComparisonOperator.NotEqual) => RuleType.ReferenceNotEqual,
            (ComparisonTarget.Reference, ComparisonOperator.Greater) => RuleType.ReferenceGreater,
            (ComparisonTarget.Reference, ComparisonOperator.Less) => RuleType.ReferenceLess,
            (ComparisonTarget.ValueSet, ComparisonOperator.WhiteList) => RuleType.ValueSetWhitelist,
            (ComparisonTarget.ValueSet, ComparisonOperator.Blacklist) => RuleType.ValueSetBlacklist,
            _ => throw new ArgumentOutOfRangeException(
                $"{nameof(comparisonTarget)} - {nameof(comparisonOperator)}"
            ),
        };
    }

    private static (
        ComparisonTarget comparisonTarget,
        ComparisonOperator comparisonOperator
    ) ToPatternRuleComparisonCondition(RuleType type)
    {
        return type switch
        {
            RuleType.ReferenceEqual => (ComparisonTarget.Reference, ComparisonOperator.Equal),
            RuleType.ReferenceNotEqual => (ComparisonTarget.Reference, ComparisonOperator.NotEqual),
            RuleType.ReferenceGreater => (ComparisonTarget.Reference, ComparisonOperator.Greater),
            RuleType.ReferenceLess => (ComparisonTarget.Reference, ComparisonOperator.Less),
            RuleType.ValueSetBlacklist => (ComparisonTarget.ValueSet, ComparisonOperator.Blacklist),
            RuleType.ValueSetWhitelist => (ComparisonTarget.ValueSet, ComparisonOperator.WhiteList),
            _ => throw new ArgumentOutOfRangeException(nameof(type)),
        };
    }
}
