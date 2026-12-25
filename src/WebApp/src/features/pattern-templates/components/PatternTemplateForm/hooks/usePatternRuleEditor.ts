import { useCallback, useMemo } from "react";
import { usePatternTemplateForm } from "./usePatternTemplateForm";
import {
  type PatternRuleDetail,
  type UpdatePatternRuleRequest,
} from "@/client";
// import { useRemoveRule } from "@/features/pattern-templates/hooks/useRemoveRule";
import { useUpdateRule } from "@/features/pattern-templates/hooks/useUpdateRule";

export function usePatternRuleEditor(
  patternTemplateId?: string,
  groupId?: string,
  ruleId?: string,
) {
  const { rulesById, rulesDispatch, isRuleDirty } = usePatternTemplateForm();

  const { mutateAsync: updateRuleAsync } = useUpdateRule();
  // const { mutateAsync: removeRuleAsync } = useRemoveRule();

  const rule = useMemo(
    () => (ruleId ? rulesById.get(ruleId) : undefined),
    [ruleId, rulesById],
  );

  const isDirty = useMemo(
    () => (ruleId ? isRuleDirty(ruleId) : false),
    [ruleId, isRuleDirty],
  );

  const setRule = useCallback(
    (changes: PatternRuleDetail) => {
      rulesDispatch({ type: "UPDATE", payload: changes });
    },
    [rulesDispatch],
  );

  const save = useCallback(
    async (changes: PatternRuleDetail) => {
      if (!patternTemplateId || !groupId || !ruleId)
        throw new Error("PatternTemplateId is undefined!");

      await updateRuleAsync({
        patternTemplateId,
        groupId: groupId,
        ruleId,
        parameters: {
          name: changes.name,
          type: changes.type,
          valueSet: changes.valueSet,
          numberSegments: changes.numberSegments,
        } as UpdatePatternRuleRequest,
      });
      rulesDispatch({ type: "MARK_SAVED", payload: { ruleId } });
    },
    [patternTemplateId, groupId, ruleId, rulesDispatch, updateRuleAsync],
  );

  const undo = useCallback(() => {
    if (!patternTemplateId || !ruleId) return;
    rulesDispatch({ type: "RESET", payload: { ruleId } });
  }, [patternTemplateId, ruleId, rulesDispatch]);

  return {
    rule,
    setRule,
    save,
    undo,
    // removeRule,
    isDirty,
  };
}
