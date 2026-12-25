import { useMutation } from "@tanstack/react-query";
import { removePatternRule } from "../api/patternTemplate";

export function useRemoveRule() {
  return useMutation({
    mutationKey: ["pattern-group", "remove-rule"],
    mutationFn: ({
      patternTemplateId,
      groupId,
      ruleId,
    }: {
      patternTemplateId: string;
      groupId: string;
      ruleId: string;
    }) => removePatternRule(patternTemplateId, groupId, ruleId),
  });
}
