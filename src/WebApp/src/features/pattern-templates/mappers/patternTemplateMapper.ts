import type { PatternTemplateDetail } from "@/client";
import type { PatternTemplateFormValues } from "../types/PatternTemplateFormValues";

export function toPatternTemplateFormValues(
  dto: PatternTemplateDetail,
): PatternTemplateFormValues {
  return {
    generalInfo: {
      name: dto.name,
      description: dto.description,
      score: dto.score,
      isPublic: dto.isPublic,
      isActive: dto.isActive,
    },
    groups: new Map(dto.groups.map((g) => [g.id, g])),
    rules: new Map(dto.rules.map((r) => [r.id, r])),
  };
}
