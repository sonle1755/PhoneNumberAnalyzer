import { createContext, type Dispatch } from "react";
import type { PatternGeneralInfo } from "@/features/pattern-templates/types/PatternTemplateFormValues";
import type { PatternGroupResponse, PatternRuleResponse } from "@/client";
import type { GroupAction, RuleAction } from "./types";

export interface PatternTemplateFormContextValue {
  patternTemplateId?: string;

  // GENERAL INFO
  currentGeneralInfo: PatternGeneralInfo;
  setCurrentGeneralInfo: (data: PatternGeneralInfo) => void;
  resetCurrentGeneralInfo: () => void;
  markGeneralInfoSaved: () => void;
  isGeneralInfoDirty: boolean;

  rulesById: Map<string, PatternRuleResponse>;
  ruleIdsByGroupId: Map<string, Set<string>>;

  groupsById: Map<string, PatternGroupResponse>;
  groupIdsByParentId: Map<string | null, Set<string>>;

  // GROUP HANDLERS
  rootGroupId: string | undefined;
  groupsDispatch: Dispatch<GroupAction>;
  isGroupDirty: (groupId: string) => boolean;

  // RULE HANDLERS
  rulesDispatch: Dispatch<RuleAction>;
  isRuleDirty: (ruleId: string) => boolean;
}

export const PatternTemplateFormContext =
  createContext<PatternTemplateFormContextValue | null>(null);
