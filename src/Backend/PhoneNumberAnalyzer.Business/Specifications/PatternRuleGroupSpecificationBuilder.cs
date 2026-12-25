using System.Collections.Immutable;
using PhoneNumberAnalyzer.Business.Specifications.Composite;
using PhoneNumberAnalyzer.Business.Specifications.Leaf;
using PhoneNumberAnalyzer.Data.Entities;
using PhoneNumberAnalyzer.Data.Enums;

namespace PhoneNumberAnalyzer.Business.Specifications;

/// <summary>
/// Recursively converts a persisted PatternRuleGroup tree into a single
/// ISpecification. This is the only place that understands the entity
/// shape (PatternRuleGroup / PatternRule / PatternRulePosition / PatternRuleValue) -
/// everything under Specifications/ stays decoupled from Data entities.
/// </summary>
public static class PatternRuleGroupSpecificationBuilder
{
    public static ISpecification Build(
        PatternGroup currGroup,
        ImmutableArray<PatternGroup> groups,
        ImmutableArray<PatternRule> rules
    )
    {
        var childGroups = groups.Where(g => g.ParentId == currGroup.Id);
        var childRules = rules.Where(r => r.GroupId == currGroup.Id);
        // Per the "rules-only OR child-groups-only" invariant, exactly one
        // of these collections should be populated.
        if (childRules.Any())
        {
            var ruleSpecs = childRules.Select(BuildRuleSpecification).ToList();
            return Combine(ruleSpecs, currGroup.MatchMode);
        }

        if (childGroups.Any())
        {
            var childSpecs = childGroups.Select(g => Build(g, groups, rules)).ToList(); // recursive call
            return Combine(childSpecs, currGroup.MatchMode);
        }

        throw new InvalidOperationException(
            $"PatternRuleGroup '{currGroup.Id}' has neither rules nor child groups."
        );
    }

    private static ISpecification Combine(
        IReadOnlyCollection<ISpecification> specs,
        PatternGroupMatchMode matchOperator
    ) =>
        matchOperator switch
        {
            PatternGroupMatchMode.All => new AllSpecification(specs),
            PatternGroupMatchMode.Any => new AnySpecification(specs),
            _ => throw new NotSupportedException($"Unhandled match operator: {matchOperator}"),
        };

    private static ISpecification BuildRuleSpecification(PatternRule rule)
    {
        var srcSegments = rule.NumberSegments.Where(r => !r.IsReference).ToImmutableArray();

        var reference = rule.NumberSegments.FirstOrDefault(r => r.IsReference);

        var valueSet = rule.ValueSet.ToImmutableArray();

        return (rule.ComparisonTarget, rule.ComparisonOperator) switch
        {
            // Reference
            (ComparisonTarget.Reference, ComparisonOperator.Equal) => new ReferenceSpecification(
                targets: srcSegments,
                reference: reference!,
                isEqual: true,
                offset: 0
            ),
            (ComparisonTarget.Reference, ComparisonOperator.NotEqual) => new ReferenceSpecification(
                targets: srcSegments,
                reference: reference!,
                isEqual: false,
                offset: 0
            ),
            (ComparisonTarget.Reference, ComparisonOperator.Greater or ComparisonOperator.Less) =>
                new ReferenceSpecification(
                    targets: srcSegments,
                    reference: reference!,
                    isEqual: false,
                    offset: rule.Offset
                ),

            // ValueSet
            (ComparisonTarget.ValueSet, ComparisonOperator.WhiteList) => new ValueSetSpecification(
                srcSegments: srcSegments,
                valueSet: valueSet,
                blacklist: false
            ),
            (ComparisonTarget.ValueSet, ComparisonOperator.Blacklist) => new ValueSetSpecification(
                srcSegments: srcSegments,
                valueSet: valueSet,
                blacklist: true
            ),

            _ => throw new NotSupportedException(
                $"Unhandled Comparison pair: Target - {rule.ComparisonTarget}; Operator - {rule.ComparisonOperator}"
            ),
        };
    }
}
