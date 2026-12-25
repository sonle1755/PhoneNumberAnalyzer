import { useMutation } from "@tanstack/react-query";
import { removePatternGroup } from "../api/patternTemplate";

export function useRemoveGroup() {
  return useMutation({
    mutationKey: ["pattern-group", "remove"],
    mutationFn: ({
      patternTemplateId,
      groupId,
    }: {
      patternTemplateId: string;
      groupId: string;
    }) => removePatternGroup(patternTemplateId, groupId),
  });
}
