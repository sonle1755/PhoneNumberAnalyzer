import {
  Box,
  Button,
  Divider,
  IconButton,
  InputBase,
  isEmpty,
  lighten,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  MenuItem,
  Paper,
  Select,
  Stack,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Tooltip,
  Typography,
  useTheme,
} from "@mui/material";
import FolderOutlinedIcon from "@mui/icons-material/FolderOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import AddIcon from "@mui/icons-material/Add";
import { PatternGroupMatchMode, RuleType } from "@/client";
import { EmptyData } from "@/shared/components/EmptyData";
import { MATCHING_OPERATOR_LABEL } from "../constants";
import { EditorActionBar } from "./EditorActionBar";
import { useState, type ReactNode } from "react";
import { generatePath, useNavigate, useParams } from "react-router-dom";
import { useGroupEditor } from "../hooks/useGroupEditor";
import { routePaths } from "@/app/routePaths";
import { useDialog } from "@/shared/providers/dialog";
import { MutationOverlay } from "@/shared/components/MutationOverlay";

type GroupType = "GROUPS" | "RULES";
const ITEM_TYPE_ICON = {
  GROUPS: <FolderOutlinedIcon fontSize="small" />,
  RULES: <DescriptionOutlinedIcon fontSize="small" />,
} satisfies Record<GroupType, ReactNode>;

const MATCHING_OPERATOR_DESCRIPTION = {
  [PatternGroupMatchMode.ALL]:
    "Thỏa mãn khi tất cả các quy tắc / nhóm quy tắc bên dưới được đáp ứng",
  [PatternGroupMatchMode.ANY]:
    "Thỏa mãn khi có ít nhất một quy tắc / nhóm quy tắc dưới đây được đáp ứng",
} satisfies Record<PatternGroupMatchMode, string>;

export function PatternGroupEditor() {
  const theme = useTheme();
  const navigate = useNavigate();
  const dialog = useDialog();
  const { patternTemplateId, groupId } = useParams();

  const {
    group: data,
    setGroup: setData,
    childGroups,
    rules,
    undo,
    save,
    addChildGroup,
    removeGroup,
    addRule,
    removeRule,
    isDirty,
  } = useGroupEditor(patternTemplateId, groupId);

  const isLoading = false;
  const groupType: GroupType | undefined =
    childGroups.length > 0 ? "GROUPS" : rules.length > 0 ? "RULES" : undefined;

  if (!patternTemplateId || !data) return;

  const handleMatchingOperatorChange = (
    newValue: PatternGroupMatchMode | null,
  ) => {
    if (newValue == null) return;
    setData({ ...data, matchMode: newValue });
  };

  function navigateToRule(ruleId: string) {
    if (!patternTemplateId || !groupId) return;
    navigate(
      generatePath(routePaths.ruleEdit, { patternTemplateId, groupId, ruleId }),
    );
  }

  function navigateToGroup(groupId: string) {
    if (!patternTemplateId) return;
    navigate(
      generatePath(routePaths.groupEdit, { patternTemplateId, groupId }),
    );
  }

  function handleAddItem(name: string, itemType: GroupType): void {
    if (itemType === "GROUPS") {
      addChildGroup(name, PatternGroupMatchMode.ALL);
    } else if (itemType === "RULES") {
      addRule(name, RuleType.VALUE_SET_WHITELIST);
    }
  }

  async function handleRemoveGroup(
    groupId: string,
    groupName: string,
  ): Promise<void> {
    const confirm = await dialog.confirm({
      title: "Xác nhận xóa nhóm",
      message: `Bạn có chắc là muốn xóa nhóm ${groupName}?`,
      destructive: true,
    });

    if (!confirm) return;
    removeGroup(groupId);
  }

  async function handleRemoveRule(ruleId: string, ruleName: string) {
    const confirm = await dialog.confirm({
      title: "Xác nhận xóa quy tắc",
      message: `Bạn có chắc là muốn xóa quy tắc ${ruleName}?`,
      destructive: true,
    });

    if (!confirm) return;
    removeRule(ruleId);
  }
  return (
    <Stack spacing={1} sx={{ flex: 1, minHeight: 0 }}>
      <Box
        sx={{
          p: 4,
          display: "grid",
          gridTemplateColumns: "32px 1fr",
          columnGap: 2,
          borderBottom: "solid 1px",
          borderColor: "divider",
        }}
      >
        <Box
          sx={{
            width: 36,
            height: 36,
            bgcolor: lighten(theme.palette.primary.light, 0.6),
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 2,
          }}
        >
          <FolderOutlinedIcon color="primary" />
        </Box>
        <Stack spacing={1}>
          <TextField
            size="small"
            value={data.name}
            onChange={(e) => setData({ ...data, name: e.target.value })}
            required
          />
          <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
            <ToggleButtonGroup
              size="small"
              value={data.matchMode}
              color="primary"
              exclusive
              aria-label="Rule Operation"
              onChange={(_, value) => handleMatchingOperatorChange(value)}
            >
              {Object.values(PatternGroupMatchMode).map((value) => (
                <ToggleButton value={value}>
                  {MATCHING_OPERATOR_LABEL[value]}
                </ToggleButton>
              ))}
            </ToggleButtonGroup>
            <Typography variant="subtitle2">
              {MATCHING_OPERATOR_DESCRIPTION[data.matchMode]}
            </Typography>
          </Box>
        </Stack>
      </Box>
      <Stack
        sx={{
          px: 4,
          pt: 2,
          flex: 1,
          minHeight: 0,
        }}
      >
        <Box
          sx={{
            mb: 1,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
            Nội dung:
            {childGroups.length
              ? `${childGroups.length} nhóm quy tắc`
              : rules
                ? `${rules.length} quy tắc`
                : ""}
          </Typography>
        </Box>
        <Divider />
        <Box sx={{ pt: 2 }}>
          <Typography variant="subtitle2" sx={{ color: "rgba(0,0,0,0.5)" }}>
            Một nhóm chỉ có thể chứa danh sách các nhóm quy tắc hoặc các quy tắc
          </Typography>
          <QuickAddItem groupType={groupType} onAddItem={handleAddItem} />
        </Box>

        <Box
          sx={{
            mt: 2,
            mb: 1,
            flex: 1,
            minHeight: 0,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <MutationOverlay mutationKey={["pattern-group"]}>
            {childGroups.length || rules.length ? (
              <List
                disablePadding
                sx={{
                  flex: 1,
                  minHeight: 0,
                  overflowY: "auto",
                  "& .MuiListItem-root:not(:first-of-type)": {
                    borderTop: "1px solid",
                    borderColor: "divider",
                  },
                }}
              >
                {childGroups.map((g) => (
                  <GroupContentItem
                    key={g.id}
                    id={g.id}
                    text={g.name}
                    icon={ITEM_TYPE_ICON["GROUPS"]}
                    onViewDetail={() => navigateToGroup(g.id)}
                    onRemove={() => handleRemoveGroup(g.id, g.name)}
                  />
                ))}
                {rules.map((r) => (
                  <GroupContentItem
                    key={r.id}
                    id={r.id}
                    text={r.name}
                    icon={ITEM_TYPE_ICON["RULES"]}
                    onViewDetail={() => navigateToRule(r.id)}
                    onRemove={() => handleRemoveRule(r.id, r.name)}
                  />
                ))}
              </List>
            ) : (
              <EmptyData />
            )}
          </MutationOverlay>
        </Box>
      </Stack>
      <EditorActionBar>
        <Button
          size="small"
          variant="outlined"
          onClick={undo}
          sx={{
            borderRadius: 1,
          }}
        >
          Hoàn tác
        </Button>
        <Button
          size="small"
          variant="contained"
          disabled={!isDirty}
          onClick={save}
          loading={isLoading}
          sx={{
            borderRadius: 1,
          }}
        >
          Lưu nhóm
        </Button>
      </EditorActionBar>
    </Stack>
  );
}

function GroupContentItem({
  text,
  icon,
  onRemove,
  onViewDetail,
}: {
  id: string;
  text: string;
  icon: ReactNode;
  onRemove: () => void;
  onViewDetail: () => void;
}) {
  return (
    <ListItem
      disablePadding
      sx={{
        bgcolor: "background.paper",
      }}
    >
      <ListItemButton>
        <ListItemIcon>{icon}</ListItemIcon>
        <ListItemText primary={text} />
        <Box sx={{ display: "flex" }}>
          <Tooltip title="Chỉnh sửa">
            <IconButton edge="start" color="primary">
              <EditOutlinedIcon onClick={onViewDetail} />
            </IconButton>
          </Tooltip>
          <Divider sx={{ height: 28, m: 0.5 }} orientation="vertical" />
          <Tooltip title="Xóa">
            <IconButton edge="end" color="error">
              <DeleteOutlinedIcon onClick={onRemove} />
            </IconButton>
          </Tooltip>
        </Box>
      </ListItemButton>
    </ListItem>
  );
}

function QuickAddItem({
  groupType,
  onAddItem,
}: {
  groupType?: GroupType;
  onAddItem: (name: string, itemMode: GroupType) => void;
}) {
  const [name, setName] = useState<string>("");
  const [itemMode, setItemMode] = useState<GroupType>(groupType ?? "GROUPS");
  const handleAddItem = () => {
    const itemName = name.trim();
    if (isEmpty(itemName) || !itemMode) return;
    onAddItem(itemName, itemMode);
    setName("");
  };
  return (
    <Stack sx={{ pb: 1 }}>
      <Paper
        elevation={0}
        sx={{
          mt: 2,
          mb: 1,
          pl: 2,
          pr: 1,
          height: 50,
          display: "flex",
          // gridTemplateColumns: "40px auto 1fr auto 40px",
          alignItems: "center",
        }}
      >
        <Select
          id="item-type-select"
          value={itemMode}
          onChange={(e) => setItemMode(e.target.value)}
          variant="standard"
          disabled={groupType !== undefined}
          disableUnderline
          renderValue={(selected) => ITEM_TYPE_ICON[selected]}
          sx={{
            minWidth: 0,
            "& .MuiSelect-select": {
              display: "flex",
              alignItems: "center",
            },
          }}
        >
          <MenuItem value="GROUPS" sx={{ gap: 1 }}>
            {ITEM_TYPE_ICON["GROUPS"]} {"-"}
            <Box component="span" sx={{ lineHeight: 1 }}>
              Nhóm
            </Box>
          </MenuItem>
          <MenuItem value="RULES" sx={{ gap: 1 }}>
            {ITEM_TYPE_ICON["RULES"]} {"-"}
            <Box component="span" sx={{ lineHeight: 1 }}>
              Quy tắc
            </Box>
          </MenuItem>
        </Select>
        <Divider sx={{ height: 28, m: 0.5 }} orientation="vertical" />
        <InputBase
          sx={{
            mx: 1,
            flex: 1,
          }}
          value={name}
          placeholder="Tên"
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              handleAddItem();
            }
          }}
        />
        <Divider sx={{ height: 28, m: 0.5 }} orientation="vertical" />
        <Tooltip title={`Thêm ${itemMode === "GROUPS" ? "nhóm" : "quy tắc"}`}>
          <span>
            <IconButton
              color="primary"
              aria-label="Add item"
              disabled={isEmpty(name)}
            >
              <AddIcon onClick={() => handleAddItem()} />
            </IconButton>
          </span>
        </Tooltip>
      </Paper>
    </Stack>
  );
}
