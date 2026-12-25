import { useReducer, useState } from "react";
import { groupsReducer, rulesReducer } from "../reducers";
import type { PatternGroupDetail, PatternRuleDetail } from "@/client";
import type {
  PatternGeneralInfo,
  PatternTemplateFormValues,
} from "@/features/pattern-templates/types/PatternTemplateFormValues";
import type { PatternTemplateFormContextValue } from "../PatternTemplateFormContext";
import { isEqualIgnoringWhitespace } from "@/utils/equalityUtils";

export function usePatternTemplateFormState(
  initialFormValues: PatternTemplateFormValues,
  patternTemplateId?: string,
): PatternTemplateFormContextValue {
  const [initialGeneralInfo, setInitialGeneralInfo] =
    useState<PatternGeneralInfo>(initialFormValues.generalInfo);
  const [currentGeneralInfo, setCurrentGeneralInfo] =
    useState<PatternGeneralInfo>(initialFormValues.generalInfo);

  const [rootGroupId] = useState<string | undefined>(
    [...initialFormValues.groups.values()].find((g) => !g.parentId)?.id,
  );

  function markGeneralInfoSaved() {
    setInitialGeneralInfo(currentGeneralInfo);
  }

  function resetCurrentGeneralInfo() {
    setCurrentGeneralInfo(initialGeneralInfo);
  }

  const [groupsState, groupsDispatch] = useReducer(groupsReducer, {
    initial: initialFormValues.groups,
    current: new Map(initialFormValues.groups),
  });

  const [rulesState, rulesDispatch] = useReducer(rulesReducer, {
    initial: initialFormValues.rules,
    current: new Map(initialFormValues.rules),
  });

  const groupIdsByParentId = indexChildGroupIdsByParentId([
    ...groupsState.current.values(),
  ]);

  const ruleIdsByGroupId = indexRuleIdsByGroupId([
    ...rulesState.current.values(),
  ]);

  const isGeneralInfoDirty = !isEqualIgnoringWhitespace(
    initialGeneralInfo,
    currentGeneralInfo,
  );
  const isRuleDirty = (ruleId: string): boolean => {
    return !isEqualIgnoringWhitespace(
      rulesState.initial.get(ruleId),
      rulesState.current.get(ruleId),
    );
  };
  const isGroupDirty = (groupId: string): boolean =>
    !isEqualIgnoringWhitespace(
      groupsState.initial.get(groupId),
      groupsState.current.get(groupId),
    );

  return {
    patternTemplateId,

    // GENERAL INFO HANDLERS
    currentGeneralInfo,
    setCurrentGeneralInfo,
    resetCurrentGeneralInfo,
    markGeneralInfoSaved,
    isGeneralInfoDirty,

    rulesById: rulesState.current,
    ruleIdsByGroupId,

    groupsById: groupsState.current,
    groupIdsByParentId,

    // GROUP HANDLERS
    rootGroupId,
    groupsDispatch,
    isGroupDirty,

    // RULE HANDLERS
    rulesDispatch,
    isRuleDirty,
  };
}

function indexChildGroupIdsByParentId(
  patternGroups: PatternGroupDetail[],
): Map<string, Set<string>> {
  return patternGroups.reduce(
    (result: Map<string, Set<string>>, patternGroup: PatternGroupDetail) => {
      const parentGroupId = patternGroup.parentId;
      if (!parentGroupId) return result;
      const childGroupIds = result.get(parentGroupId) || new Set();
      childGroupIds.add(patternGroup.id);
      result.set(parentGroupId, childGroupIds);
      return result;
    },
    new Map(),
  );
}

function indexRuleIdsByGroupId(
  patternRules: PatternRuleDetail[],
): Map<string, Set<string>> {
  return patternRules.reduce(
    (result: Map<string, Set<string>>, patternRule: PatternRuleDetail) => {
      const groupId = patternRule.groupId;
      const childRuleIds = result.get(groupId) || new Set();
      childRuleIds.add(patternRule.id);
      result.set(groupId, childRuleIds);
      return result;
    },
    new Map(),
  );
}
