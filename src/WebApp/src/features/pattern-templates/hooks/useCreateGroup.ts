import { useMutation } from "@tanstack/react-query";
import { createPatternGroup } from "../api/patternTemplate";
import type { CreatePatternGroupRequest } from "@/client";

export function useCreateGroup() {
  return useMutation({
    mutationKey: ["pattern-group", "add-child-group"],
    mutationFn: ({
      patternTemplateId,
      parentGroupId,
      parameters,
    }: {
      patternTemplateId: string;
      parentGroupId: string;
      parameters: CreatePatternGroupRequest;
    }) => createPatternGroup(patternTemplateId, parentGroupId, parameters),
  });
}
