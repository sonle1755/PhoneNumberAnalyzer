import { useMutation } from "@tanstack/react-query";
import { createPatternRule } from "../api/patternTemplate";
import type { CreatePatternRuleRequest } from "@/client";

export function useCreateRule() {
  return useMutation({
    mutationKey: ["pattern-group", "add-rule"],
    mutationFn: ({
      patternTemplateId,
      groupId,
      parameters,
    }: {
      patternTemplateId: string;
      groupId: string;
      parameters: CreatePatternRuleRequest;
    }) => createPatternRule(patternTemplateId, groupId, parameters),
  });
}
