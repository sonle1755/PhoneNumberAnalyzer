import { useCallback, useMemo } from "react";
import { usePatternTemplateForm } from "./usePatternTemplateForm";
import {
  PatternGroupMatchMode,
  RuleType,
  type PatternGroupResponse,
} from "@/client";
import { useCreateGroup } from "@/features/pattern-templates/hooks/useCreateGroup";
import { useRemoveGroup } from "@/features/pattern-templates/hooks/useRemoveGroup";
import { useCreateRule } from "@/features/pattern-templates/hooks/useCreateRule";
import { useRemoveRule } from "@/features/pattern-templates/hooks/useRemoveRule";
import { useUpdateGroup } from "@/features/pattern-templates/hooks/useUpdateGroup";

export function useGroupEditor(patternTemplateId?: string, groupId?: string) {
  const { groupsById, rulesById, groupsDispatch, rulesDispatch, isGroupDirty } =
    usePatternTemplateForm();

  const { mutateAsync: updateGroupAsync } = useUpdateGroup();
  const { mutateAsync: createChildGroupAsync } = useCreateGroup();
  const { mutateAsync: removeGroupAsync } = useRemoveGroup();
  const { mutateAsync: createRuleAsync } = useCreateRule();
  const { mutateAsync: removeRuleAsync } = useRemoveRule();

  const group = useMemo(
    () => patternTemplateId && groupId && groupsById.get(groupId),
    [patternTemplateId, groupId, groupsById],
  );

  const isDirty = useMemo(
    () => (groupId ? isGroupDirty(groupId) : false),
    [groupId, isGroupDirty],
  );

  const childGroups = useMemo(
    () => [...groupsById.values()].filter((g) => g.parentId === groupId),
    [groupId, groupsById],
  );

  const rules = useMemo(
    () => [...rulesById.values()].filter((g) => g.groupId === groupId),
    [groupId, rulesById],
  );

  const setGroup = useCallback(
    (changes: PatternGroupResponse) => {
      groupsDispatch({ type: "UPDATE", payload: changes });
    },
    [groupsDispatch],
  );

  const addChildGroup = useCallback(
    async (name: string, matchMode: PatternGroupMatchMode) => {
      if (!patternTemplateId || !groupId) return;
      const newGroup = await createChildGroupAsync({
        patternTemplateId: patternTemplateId,
        parentGroupId: groupId,
        parameters: { name, matchMode },
      });
      groupsDispatch({ type: "ADD", payload: newGroup });
    },
    [groupsDispatch, createChildGroupAsync, groupId, patternTemplateId],
  );

  const removeGroup = useCallback(
    async (groupId: string) => {
      if (!patternTemplateId) return;
      await removeGroupAsync({
        patternTemplateId,
        groupId,
      });
      groupsDispatch({ type: "REMOVE", payload: { groupId } });
    },
    [groupsDispatch, removeGroupAsync, patternTemplateId],
  );

  const addRule = useCallback(
    async (name: string, type: RuleType) => {
      if (!patternTemplateId || !groupId) return;
      const newRule = await createRuleAsync({
        patternTemplateId,
        groupId,
        parameters: {
          name,
          type,
          valueSet: [],
          offset: 0,
          numberSegments: [],
        },
      });
      rulesDispatch({ type: "ADD", payload: newRule });
    },
    [rulesDispatch, createRuleAsync, patternTemplateId, groupId],
  );

  const removeRule = useCallback(
    async (ruleId: string) => {
      if (!patternTemplateId || !groupId) return;
      await removeRuleAsync({
        patternTemplateId,
        groupId,
        ruleId,
      });
      rulesDispatch({ type: "REMOVE", payload: { ruleId } });
    },
    [rulesDispatch, removeRuleAsync, patternTemplateId, groupId],
  );

  const save = useCallback(async () => {
    if (!patternTemplateId || !groupId || !group)
      throw new Error("PatternTemplateId or GroupId is undefined!");
    await updateGroupAsync({
      patternTemplateId,
      groupId,
      parameters: {
        name: group.name,
        matchMode: group.matchMode,
      },
    });
    groupsDispatch({ type: "MARK_SAVED", payload: { groupId } });
  }, [patternTemplateId, groupId, group, groupsDispatch, updateGroupAsync]);

  const undo = useCallback(() => {
    if (!groupId) throw new Error("GroupId undefined!");
    groupsDispatch({ type: "RESET", payload: { groupId } });
  }, [groupId, groupsDispatch]);
  return {
    group,
    setGroup,
    save,
    undo,
    addChildGroup,
    removeGroup,
    addRule,
    removeRule,
    childGroups,
    rules,
    isDirty,
  };
}
