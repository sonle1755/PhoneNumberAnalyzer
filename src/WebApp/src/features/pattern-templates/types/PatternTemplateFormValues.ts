import type { PatternGroupDetail, PatternRuleDetail } from "@/client";

export interface PatternTemplateFormValues {
  generalInfo: PatternGeneralInfo;
  groups: Map<string, PatternGroupDetail>;
  rules: Map<string, PatternRuleDetail>;
}

export interface PatternGeneralInfo {
  name: string;
  description: string;
  score: number;
  isActive: boolean;
  isPublic: boolean;
}
