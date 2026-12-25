import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updatePatternTemplate } from "../api/patternTemplate";
import type { UpdatePatternTemplateRequest } from "@/client";

interface UpdatePatternTemplateVars {
  patternTemplateId: string;
  payload: UpdatePatternTemplateRequest;
}
export function useUpdatePatternTemplate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["pattern-template", "update"],
    mutationFn: ({ patternTemplateId, payload }: UpdatePatternTemplateVars) =>
      updatePatternTemplate(patternTemplateId, payload),
    onSuccess: (patternTemplateId) => {
      queryClient.invalidateQueries({ queryKey: ["pattern-templates"] });
      queryClient.invalidateQueries({
        queryKey: ["pattern-templates", patternTemplateId],
      });
    },
  });
}
