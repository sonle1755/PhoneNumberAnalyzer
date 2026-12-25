import { useMutation } from "@tanstack/react-query";
import { updatePatternGroup } from "../api/patternTemplate";
import type { UpdatePatternGroupRequest } from "@/client";

export function useUpdateGroup() {
  return useMutation({
    mutationKey: ["pattern-group", "update"],
    mutationFn: ({
      patternTemplateId,
      groupId,
      parameters,
    }: {
      patternTemplateId: string;
      groupId: string;
      parameters: UpdatePatternGroupRequest;
    }) => updatePatternGroup(patternTemplateId, groupId, parameters),
  });
}
