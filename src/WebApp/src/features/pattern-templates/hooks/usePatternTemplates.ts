import { useQuery } from "@tanstack/react-query";
import { fetchAccessiblePatternTemplates } from "../api/patternTemplate";

export function usePatternTemplates() {
  return useQuery({
    queryKey: ["pattern-templates"],
    queryFn: fetchAccessiblePatternTemplates,
  });
}
