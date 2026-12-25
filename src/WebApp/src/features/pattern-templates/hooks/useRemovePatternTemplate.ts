import { useMutation, useQueryClient } from "@tanstack/react-query";
import { removePatternTemplate } from "../api/patternTemplate";

export function useDeletePatternTemplate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => removePatternTemplate(id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["pattern-templates"] });
    },
  });
}
