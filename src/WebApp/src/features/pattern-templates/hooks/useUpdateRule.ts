import { useMutation } from "@tanstack/react-query";
import { updatePatternRule } from "../api/patternTemplate";
import type { UpdatePatternRuleRequest } from "@/client";

export function useUpdateRule() {
  return useMutation({
    mutationKey: ["pattern-rule", "update"],
    mutationFn: ({
      patternTemplateId,
      groupId,
      ruleId,
      parameters,
    }: {
      patternTemplateId: string;
      groupId: string;
      ruleId: string;
      parameters: UpdatePatternRuleRequest;
    }) => updatePatternRule(patternTemplateId, groupId, ruleId, parameters),
  });
}
