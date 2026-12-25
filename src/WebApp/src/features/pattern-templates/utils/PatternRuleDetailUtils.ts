import { RuleType, type CreatePatternRuleRequest } from "@/client";

interface CreateEmptyRuleOpts {
  name?: string;
}
export function createEmptyRule({
  name = "",
}: CreateEmptyRuleOpts): CreatePatternRuleRequest {
  return {
    name: name,
    type: RuleType.VALUE_SET_WHITELIST,
    offset: 0,
    valueSet: [],
    numberSegments: [],
  };
}
