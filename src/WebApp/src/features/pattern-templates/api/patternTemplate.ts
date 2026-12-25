import {
  getApiPatternTemplatesGetPublic as getPublicPatternTemplates,
  getApiPatternTemplatesGetAccessible as getAccessiblePatternTemplates,
  getApiPatternTemplatesByPatternTemplateId as getPatternTemplateById,
  postApiPatternTemplates as postPatternTemplate,
  putApiPatternTemplatesByPatternTemplateId as putPatternTemplate,
  deleteApiPatternTemplatesByPatternTemplateId as deletePatternTemplate,
  postApiPatternTemplatesByPatternTemplateIdGroupsByGroupIdChildGroups as postPatternChildGroup,
  putApiPatternTemplatesByPatternTemplateIdGroupsByGroupId as putPatternGroup,
  deleteApiPatternTemplatesByPatternTemplateIdGroupsByGroupId as deletePatternGroup,
  postApiPatternTemplatesByPatternTemplateIdGroupsByGroupIdRules as postPatternRule,
  deleteApiPatternTemplatesByPatternTemplateIdByGroupIdRulesByRuleId as deletePatternRule,
  putApiPatternTemplatesByPatternTemplateIdGroupsByGroupIdRulesByRuleId as putPatternRule,
} from "@/client";
import type {
  PatternTemplateDetail,
  PatternTemplateSummary,
  CreatePatternTemplateRequest,
  UpdatePatternTemplateRequest,
  PatternGroupDetail,
  PatternRuleDetail,
  CreatePatternGroupRequest,
  UpdatePatternGroupRequest,
  CreatePatternRuleRequest,
  UpdatePatternRuleRequest,
} from "@/client";

export async function fetchPublicPatternTemplates(): Promise<
  PatternTemplateSummary[]
> {
  const { data } = await getPublicPatternTemplates();
  if (!data) throw new Error("Failed to fetch public Pattern Templates!");
  return data;
}

export async function fetchAccessiblePatternTemplates(): Promise<
  PatternTemplateSummary[]
> {
  const { data } = await getAccessiblePatternTemplates();
  if (!data) throw new Error("Failed to fetch accessible Pattern Templates!");
  return data;
}

export async function fetchPatternTemplateById(
  patternTemplateId: string,
): Promise<PatternTemplateDetail | null> {
  const { data } = await getPatternTemplateById({
    path: { patternTemplateId },
  });
  return data ?? null;
}

export async function createPatternTemplate(
  command: CreatePatternTemplateRequest,
): Promise<string> {
  const { data, error } = await postPatternTemplate({ body: command });
  if (!data || error) throw new Error("Failed to create Pattern Templates!");
  return data;
}

export async function updatePatternTemplate(
  patternTemplateId: string,
  command: UpdatePatternTemplateRequest,
): Promise<string> {
  const { error } = await putPatternTemplate({
    path: { patternTemplateId },
    body: command,
  });
  if (error) throw new Error("Failed to update Pattern Template!");
  return patternTemplateId;
}

export async function removePatternTemplate(
  patternTemplateId: string,
): Promise<void> {
  await deletePatternTemplate({
    path: { patternTemplateId },
  });
}

export async function createPatternGroup(
  patternTemplateId: string,
  groupId: string,
  parameters: CreatePatternGroupRequest,
): Promise<PatternGroupDetail> {
  const { data, error } = await postPatternChildGroup({
    path: {
      patternTemplateId: patternTemplateId,
      groupId: groupId,
    },
    body: parameters,
  });
  if (!data || error) throw new Error("Failed to create Pattern Group!");
  return data;
}

export async function updatePatternGroup(
  patternTemplateId: string,
  groupId: string,
  parameters: UpdatePatternGroupRequest,
): Promise<void> {
  const { error } = await putPatternGroup({
    path: {
      patternTemplateId: patternTemplateId,
      groupId: groupId,
    },
    body: parameters,
  });
  if (error) throw new Error("Failed to update Pattern Group!");
}

export async function removePatternGroup(
  patternTemplateId: string,
  groupId: string,
): Promise<void> {
  const { error } = await deletePatternGroup({
    path: {
      patternTemplateId: patternTemplateId,
      groupId: groupId,
    },
  });
  if (error) throw new Error("Failed to delete Pattern Group!");
}

export async function createPatternRule(
  patternTemplateId: string,
  groupId: string,
  payload: CreatePatternRuleRequest,
): Promise<PatternRuleDetail> {
  const { data, error } = await postPatternRule({
    path: { patternTemplateId, groupId },
    body: payload,
  });
  if (!data || error) throw new Error("Failed to create Pattern Rule!");
  return data;
}

export async function removePatternRule(
  patternTemplateId: string,
  groupId: string,
  ruleId: string,
): Promise<void> {
  const { data, error } = await deletePatternRule({
    path: {
      patternTemplateId,
      groupId,
      ruleId,
    },
  });
  if (!data && error) throw new Error("Failed to delete Pattern Rule!");
}

export async function updatePatternRule(
  patternTemplateId: string,
  groupId: string,
  ruleId: string,
  parameters: UpdatePatternRuleRequest,
): Promise<void> {
  const { error } = await putPatternRule({
    path: {
      patternTemplateId,
      groupId,
      ruleId,
    },
    body: parameters,
  });
  if (error) throw new Error("Failed to update Pattern Rule!");
}
