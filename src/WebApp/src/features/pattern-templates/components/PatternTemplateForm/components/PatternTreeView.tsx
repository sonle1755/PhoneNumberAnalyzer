import { type TreeItemSlotProps } from "@mui/x-tree-view/TreeItem";
import {
  Badge,
  Box,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import { SimpleTreeView } from "@mui/x-tree-view/SimpleTreeView";
import { TreeItem, treeItemClasses } from "@mui/x-tree-view";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import FolderOutlinedIcon from "@mui/icons-material/FolderOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import { useState, type ReactNode } from "react";
import {
  GENERAL_INFO_TREE_VIEW_ITEM,
  MATCHING_OPERATOR_LABEL,
} from "../constants";
import { usePatternTemplateForm } from "../hooks/usePatternTemplateForm";
import { PatternGroupMatchMode } from "@/client";
import { generatePath, NavLink } from "react-router-dom";
import { routePaths } from "@/app/routePaths";

const TREE_ITEM_ID_SEP = ":";

type PatternTreeViewItemType = "GENERAL" | "GROUP" | "RULE";

const itemIcon = {
  ["GENERAL"]: <InfoOutlinedIcon fontSize="small" />,
  ["RULE"]: <DescriptionOutlinedIcon fontSize="small" />,
  ["GROUP"]: <FolderOutlinedIcon fontSize="small" />,
} satisfies Record<PatternTreeViewItemType, ReactNode>;

function MatchModeChip({ operator }: { operator: PatternGroupMatchMode }) {
  return (
    <Box
      sx={{
        bgcolor: "divider",
        borderRadius: 1,
        minWidth: 40,
        textAlign: "center",
      }}
    >
      {MATCHING_OPERATOR_LABEL[operator]}
    </Box>
  );
}
interface PatternTreeViewProps {
  patternTemplateId?: string;
  groupId?: string;
  ruleId?: string;
}

export function PatternTreeView({
  patternTemplateId,
  groupId,
  ruleId,
}: PatternTreeViewProps) {
  const generalInfoPath = patternTemplateId
    ? generatePath(routePaths.patternTemplateEdit, { patternTemplateId })
    : generatePath(routePaths.patternTemplateCreate);
  const { groupsById, isGeneralInfoDirty, rootGroupId } =
    usePatternTemplateForm();
  const groupIds = [...groupsById.keys()];
  const rootGroup = rootGroupId && groupsById.get(rootGroupId);
  const selectedItemId =
    groupId && ruleId
      ? `${groupId}${TREE_ITEM_ID_SEP}${ruleId}`
      : groupId
        ? groupId
        : "general";

  const [expandedItemIds, setExpandedItemIds] =
    useState<readonly string[]>(groupIds);

  const toggleGroupExpansion = (groupId: string, expand: boolean) => {
    setExpandedItemIds((prev) =>
      expand
        ? prev.includes(groupId)
          ? prev
          : [...prev, groupId]
        : prev.filter((id) => id !== groupId),
    );
  };

  return (
    <Stack
      component="aside"
      sx={{
        bgcolor: "rgba(0, 0, 0, 0.06)",
        borderLeft: "solid 1px",
        borderColor: "divider",
      }}
    >
      <Box
        sx={{
          height: 80,
          display: "flex",
          alignItems: "center",
          borderBottom: "solid 1px",
          borderColor: "divider",
          pl: 2,
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 700 }}>
          Cấu trúc
        </Typography>
      </Box>
      <SimpleTreeView
        onItemExpansionToggle={(_, itemId, isExpanded) => {
          toggleGroupExpansion(itemId, isExpanded);
        }}
        expandedItems={expandedItemIds}
        selectedItems={selectedItemId}
        expansionTrigger="iconContainer"
        slots={{
          expandIcon: ExpandLessIcon,
        }}
        sx={{
          [`& .${treeItemClasses.iconContainer}`]: {
            order: 2, // move icon after the label
            marginLeft: "auto", // push it to the far right
            marginRight: 0,
          },
          [`& .${treeItemClasses.label}`]: {
            flexGrow: 1, // let the label fill the row
          },
        }}
      >
        <TreeItem
          itemId={`${GENERAL_INFO_TREE_VIEW_ITEM.id}`}
          slots={{ label: PatternTreeViewItemLabel }}
          slotProps={{
            label: {
              label: GENERAL_INFO_TREE_VIEW_ITEM.label,
              type: GENERAL_INFO_TREE_VIEW_ITEM.type,
              isDirty: isGeneralInfoDirty,
            } as PatternTreeViewItemLabelProps,
            content: {
              as: NavLink,
              to: generalInfoPath,
              style: { color: "inherit", textDecoration: "none" },
            } as TreeItemSlotProps["content"],
          }}
        />

        {rootGroup && (
          <PatternTreeViewGroupItem
            key={rootGroup.id}
            groupId={rootGroup.id}
            label={rootGroup.name}
            matchingOperator={rootGroup.matchMode}
            disabled={!patternTemplateId}
          />
        )}
      </SimpleTreeView>
    </Stack>
  );
}

interface PatternTreeViewItemLabelProps {
  label: string;
  type: PatternTreeViewItemType;
  matchingOperator?: PatternGroupMatchMode | null;
  isDirty: boolean;
}

function PatternTreeViewItemLabel({
  label,
  type,
  matchingOperator,
  isDirty: isDirty,
}: PatternTreeViewItemLabelProps) {
  return (
    <Tooltip
      title={label}
      arrow
      placement="left"
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1,
      }}
    >
      <Box
        sx={{
          minWidth: 0,
          display: "flex",
          alignItems: "center",
          width: "100%",
        }}
      >
        <IconButton size="small" color="primary" sx={{ px: 1 }}>
          <Badge color="primary" variant="dot" invisible={!isDirty}>
            {itemIcon[type]}
          </Badge>
        </IconButton>
        <Typography noWrap>{label}</Typography>
        {matchingOperator != null ? (
          <Box sx={{ marginLeft: "auto" }}>
            <MatchModeChip operator={matchingOperator} />
          </Box>
        ) : undefined}
      </Box>
    </Tooltip>
  );
}

interface PatternTreeViewGroupItemProps {
  groupId: string;
  label: string;
  matchingOperator?: PatternGroupMatchMode | null;
  disabled: boolean;
}

function PatternTreeViewGroupItem({
  groupId,
  label,
  matchingOperator,
  disabled,
}: PatternTreeViewGroupItemProps) {
  const {
    patternTemplateId,
    groupsById,
    groupIdsByParentId,
    rulesById,
    ruleIdsByGroupId,
    isRuleDirty,
    isGroupDirty,
  } = usePatternTemplateForm();
  const childGroupIds = Array.from(groupIdsByParentId.get(groupId) ?? []);
  const childRuleIds = Array.from(ruleIdsByGroupId.get(groupId) ?? []);
  if (!patternTemplateId) return;
  return (
    <TreeItem
      disabled={disabled}
      itemId={groupId}
      slots={{ label: PatternTreeViewItemLabel }}
      slotProps={{
        label: {
          label: label,
          type: "GROUP",
          matchingOperator: matchingOperator,
          isDirty: isGroupDirty(groupId),
        } as PatternTreeViewItemLabelProps,
        content: {
          as: NavLink,
          to: generatePath(routePaths.groupEdit, {
            patternTemplateId,
            groupId,
          }),
          style: {
            color: "inherit",
            textDecoration: "none",
          },
        } as TreeItemSlotProps["content"],
      }}
    >
      {childGroupIds.map((gId) => (
        <PatternTreeViewGroupItem
          key={gId}
          groupId={gId}
          disabled={disabled}
          label={groupsById.get(gId)?.name ?? "Unknown"}
          matchingOperator={groupsById.get(gId)?.matchMode}
        />
      ))}
      {childRuleIds.map((rId) => (
        <TreeItem
          key={rId}
          itemId={`${groupId}${TREE_ITEM_ID_SEP}${rId}`}
          slots={{ label: PatternTreeViewItemLabel }}
          slotProps={{
            label: {
              label: rulesById.get(rId)?.name ?? "Unknown",
              type: "RULE",
              isDirty: isRuleDirty(rId),
            } as PatternTreeViewItemLabelProps,
            content: {
              as: NavLink,
              to: generatePath(routePaths.ruleEdit, {
                patternTemplateId,
                groupId,
                ruleId: rId,
              }),
              style: {
                color: "inherit",
                textDecoration: "none",
              },
            } as TreeItemSlotProps["content"],
          }}
        />
      ))}
    </TreeItem>
  );
}
