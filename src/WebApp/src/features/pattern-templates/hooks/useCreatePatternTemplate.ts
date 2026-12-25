import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createPatternTemplate } from "../api/patternTemplate";

export function useCreatePatternTemplate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["pattern-template", "create"],
    mutationFn: createPatternTemplate,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["pattern-templates"] });
    },
  });
}
