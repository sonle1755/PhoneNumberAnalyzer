import { useQuery } from "@tanstack/react-query";
import { fetchPatternTemplateById } from "../api/patternTemplate";

export function usePatternTemplate(id: string) {
  return useQuery({
    queryKey: ["pattern-templates", id],
    queryFn: () => fetchPatternTemplateById(id),
    enabled: !!id,
  });
}
