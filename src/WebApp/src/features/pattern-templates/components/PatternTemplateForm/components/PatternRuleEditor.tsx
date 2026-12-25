import {
  Box,
  Button,
  Chip,
  Divider,
  Grid,
  IconButton,
  InputBase,
  List,
  ListItem,
  ListItemSecondaryAction,
  ListItemText,
  ListSubheader,
  MenuItem,
  Select,
  Stack,
  TextField,
  Tooltip,
  Typography,
  useTheme,
} from "@mui/material";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import { PostionRangeSelect } from "./PostionRangeSelect";
import { lighten } from "@mui/material/styles";
import { RuleType, type NumberSegmentDetail } from "@/client";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import FilterCenterFocusOutlinedIcon from "@mui/icons-material/FilterCenterFocusOutlined";
import ControlPointOutlinedIcon from "@mui/icons-material/ControlPointOutlined";
import { useState } from "react";
import { EditorActionBar } from "./EditorActionBar";
import { useParams } from "react-router-dom";
import { usePatternRuleEditor } from "../hooks/usePatternRuleEditor";
import { MutationOverlay } from "@/shared/components/MutationOverlay";
import { InfoTooltip } from "@/shared/components/InfoTooltip";
import { AppNumberField } from "@/shared/components/AppNumberField";

type COMPARISION_TARGET = "REFERENCE" | "VALUE_SET";

const valueSetTypes: RuleType[] = [
  RuleType.VALUE_SET_WHITELIST,
  RuleType.VALUE_SET_BLACKLIST,
];

const offsetTypes: RuleType[] = [
  RuleType.REFERENCE_GREATER,
  RuleType.REFERENCE_LESS,
];
const ruleTypeOpts: {
  [T in COMPARISION_TARGET]: {
    label: string;
    options: { value: RuleType; label: string }[];
  };
} = {
  REFERENCE: {
    label: "Vị trí tham chiếu",
    options: [
      {
        value: RuleType.REFERENCE_GREATER,
        label: "Lớn hơn (các) số ở vị trí mục tiêu",
      },
      {
        value: RuleType.REFERENCE_LESS,
        label: "Bé hơn (các) số ở vị trí mục tiêu",
      },
      {
        value: RuleType.REFERENCE_EQUAL,
        label: "Bằng (các) số ở vị trí mục tiêu",
      },
      {
        value: RuleType.REFERENCE_NOT_EQUAL,
        label: "Khác (các) số ở vị trí mục tiêu",
      },
    ],
  },
  VALUE_SET: {
    label: "Tập giá trị cố định",
    options: [
      { value: RuleType.VALUE_SET_WHITELIST, label: "Chứa / bằng" },
      { value: RuleType.VALUE_SET_BLACKLIST, label: "Không chứa / không bằng" },
    ],
  },
} as const;

function getRangeLabel(range: NumberSegmentDetail) {
  if (range.length === 1) return `Chữ số tại vị trí thứ ${range.startAt}`;
  return `Các chữ số từ ${range.startAt} đến ${range.startAt + range.length - 1}`;
}

export function PatternRuleEditor() {
  const theme = useTheme();
  const { patternTemplateId, groupId, ruleId } = useParams();

  const {
    rule: data,
    setRule: setData,
    save,
    isDirty,
    undo,
  } = usePatternRuleEditor(patternTemplateId, groupId, ruleId);
  const [fixedValue, setFixedValue] = useState<string>("");

  if (!data) return;

  const showValueSet = valueSetTypes.includes(data.type);
  const showOffset = offsetTypes.includes(data.type);
  const targetRanges = data.numberSegments.filter((r) => !r.isReference);
  const referenceRange = data.numberSegments.find((r) => r.isReference);

  const handleAddFixedValue = () => {
    if (data.valueSet.find((v) => v === fixedValue)) return;
    setData({ ...data, valueSet: data.valueSet.concat([fixedValue]) });
    setFixedValue("");
  };

  const handleRemoveFixedValue = (value: string) => {
    setData({
      ...data,
      valueSet: data.valueSet.filter((v) => v !== value),
    });
  };

  const handleRemoveRange = (startAt: number) => {
    setData({
      ...data,
      numberSegments: data.numberSegments.filter((i) => i.startAt !== startAt),
    });
  };

  const handleSetAsReference = (startAt: number) => {
    setData({
      ...data,
      numberSegments: data.numberSegments.map((i) => ({
        ...i,
        isReference: i.startAt === startAt,
      })),
    });
  };

  const handleRuleTypeChange = (ruleType: RuleType) => {
    const ruleData = { ...data, type: ruleType };
    console.log("ruletypeChange", ruleType);

    switch (ruleType as RuleType) {
      case RuleType.VALUE_SET_WHITELIST:
      case RuleType.VALUE_SET_BLACKLIST:
        ruleData.numberSegments = data.numberSegments.map((i) => ({
          ...i,
          isReference: false,
        }));
      //falls through
      case RuleType.REFERENCE_NOT_EQUAL:
      case RuleType.REFERENCE_EQUAL:
        ruleData.offset = 0;
        break;
      default:
        break;
    }
    setData(ruleData);
  };

  return (
    <MutationOverlay mutationKey={["pattern-rule"]}>
      <Stack spacing={1} sx={{ flex: 1, minHeight: 0 }}>
        <Box
          sx={{
            p: 4,
            display: "grid",
            gridTemplateColumns: "32px 1fr",
            columnGap: 1,
            borderBottom: "solid 1px",
            borderColor: "divider",
          }}
        >
          <Box
            sx={{
              width: 30,
              height: 30,
              bgcolor: lighten(theme.palette.primary.main, 0.8),
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 2,
            }}
          >
            <DescriptionOutlinedIcon color="primary" />
          </Box>
          <Stack spacing={1}>
            <TextField
              size="small"
              value={data.name}
              onChange={(e) => setData({ ...data, name: e.target.value })}
              required
            />
            <Grid
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
              }}
            >
              <Typography
                sx={{
                  flexShrink: 0,
                }}
              >
                Loại quy tắc:
              </Typography>
              <Select
                id="rule-type-select"
                value={data.type}
                size="small"
                fullWidth
                sx={{ bgcolor: "background.paper" }}
                onChange={(e) => handleRuleTypeChange(e.target.value)}
              >
                {Object.values(ruleTypeOpts).map((item) => [
                  <ListSubheader>{item.label}</ListSubheader>,
                  ...item.options.map(({ value, label }) => (
                    <MenuItem key={value} value={value}>
                      {label}
                    </MenuItem>
                  )),
                ])}
              </Select>
            </Grid>
          </Stack>
        </Box>

        <Stack
          spacing={2}
          sx={{
            px: 4,
            py: 2,
            flex: 1,
            minHeight: 0,
          }}
        >
          <Stack
            spacing={1}
            sx={{
              p: 2,
              position: "relative",
              border: 1,
              borderRadius: 1,
              borderColor: "divider",
              flexShrink: 0,
            }}
          >
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: theme.typography.fontWeightBold,
                position: "absolute",
                top: 0,
                left: 12,
                transform: "translateY(-50%)",
                px: 1,
                bgcolor: "background.default",
                zIndex: 1,
              }}
            >
              Các vị trí
              <InfoTooltip
                text={
                  "Kéo chuột qua các chữ số để chọn, sau đó thêm vào danh sách vị trí."
                }
              />
            </Typography>
            <PostionRangeSelect
              ranges={data.numberSegments}
              onChange={(ranges) =>
                setData({ ...data, numberSegments: ranges })
              }
            />
          </Stack>
          <Grid
            container
            sx={{
              pt: 2,
              flex: 1,
              minHeight: 0,
            }}
          >
            <Grid
              size={{ xs: 12, lg: "grow" }}
              sx={{
                p: 1,
                position: "relative",
              }}
            >
              <Typography
                variant="subtitle1"
                sx={{
                  px: 1,
                  top: 0,
                  left: 12,
                  zIndex: 1,
                  position: "absolute",
                  transform: "translateY(-50%)",
                  fontWeight: theme.typography.fontWeightBold,
                  bgcolor: "background.default",
                }}
              >
                Vị trí mục tiêu:
              </Typography>
              <Box
                sx={{
                  p: 1,
                  mt: 1,
                  flex: 1,
                  minHeight: 0,
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <List
                  disablePadding
                  sx={{
                    overflowY: "auto",
                    "& .MuiListItem-root:not(:first-of-type)": {
                      borderTop: "1px solid",
                      borderColor: "divider",
                    },
                  }}
                >
                  {targetRanges.length ? (
                    targetRanges.map((i: NumberSegmentDetail) => (
                      <ListItem
                        key={i.startAt}
                        sx={{ bgcolor: "background.paper", borderRadius: 2 }}
                      >
                        <ListItemText primary={getRangeLabel(i)} />
                        <ListItemSecondaryAction
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                          }}
                        >
                          <Tooltip
                            title="Đặt làm tham chiếu"
                            placement="left"
                            arrow
                          >
                            <Box>
                              <IconButton
                                color="primary"
                                edge="end"
                                aria-label="remove-range"
                                disabled={valueSetTypes.includes(data.type)}
                              >
                                <FilterCenterFocusOutlinedIcon
                                  onClick={() =>
                                    handleSetAsReference(i.startAt)
                                  }
                                />
                              </IconButton>
                            </Box>
                          </Tooltip>
                          <Tooltip title="Xóa" placement="left" arrow>
                            <IconButton
                              color="error"
                              edge="end"
                              aria-label="remove-range"
                            >
                              <DeleteOutlinedIcon
                                onClick={() => handleRemoveRange(i.startAt)}
                              />
                            </IconButton>
                          </Tooltip>
                        </ListItemSecondaryAction>
                      </ListItem>
                    ))
                  ) : (
                    <Box sx={{ p: 2 }}>Chưa chọn!</Box>
                  )}
                </List>
              </Box>
            </Grid>

            <Grid size={{ xs: 12, lg: "grow" }}>
              <Stack
                sx={{
                  p: 2,
                  position: "relative",
                  display: showValueSet ? "none" : "flex",
                }}
              >
                <Typography
                  variant="subtitle1"
                  sx={{
                    fontWeight: theme.typography.fontWeightBold,
                    position: "absolute",
                    top: 0,
                    left: 12,
                    transform: "translateY(-50%)",
                    px: 1,
                    bgcolor: "background.default",
                    zIndex: 1,
                  }}
                >
                  Vị trí tham chiếu:
                </Typography>
                <List>
                  <ListItem
                    key="referenceRange-item"
                    sx={{ bgcolor: "background.paper", borderRadius: 2 }}
                    secondaryAction={
                      referenceRange && (
                        <Tooltip title="Xóa" placement="left" arrow>
                          <IconButton
                            color="error"
                            edge="end"
                            aria-label="remove-range"
                          >
                            <DeleteOutlinedIcon
                              onClick={() =>
                                handleRemoveRange(referenceRange.startAt)
                              }
                            />
                          </IconButton>
                        </Tooltip>
                      )
                    }
                  >
                    <ListItemText
                      primary={
                        referenceRange
                          ? getRangeLabel(referenceRange)
                          : "Chưa đặt"
                      }
                    />
                  </ListItem>
                </List>
              </Stack>
              <Stack
                sx={{
                  p: 2,
                  mt: 1,
                  display: showOffset ? "flex" : "none",
                  position: "relative",
                }}
              >
                <Typography
                  variant="subtitle1"
                  sx={{
                    fontWeight: theme.typography.fontWeightBold,
                    position: "absolute",
                    top: 0,
                    left: 12,
                    transform: "translateY(-50%)",
                    px: 1,
                    bgcolor: "background.default",
                    zIndex: 1,
                  }}
                >
                  Đơn vị:
                </Typography>
                <AppNumberField
                  min={1}
                  value={data.offset}
                  onValueChange={(value) =>
                    setData({ ...data, offset: value || 0 })
                  }
                />
              </Stack>
              <Stack
                sx={{
                  p: 2,
                  mt: 1,
                  display: showValueSet ? "flex" : "none",
                  position: "relative",
                }}
              >
                <Typography
                  variant="subtitle1"
                  sx={{
                    fontWeight: theme.typography.fontWeightBold,
                    position: "absolute",
                    top: 0,
                    left: 12,
                    transform: "translateY(-50%)",
                    px: 1,
                    bgcolor: "background.default",
                    zIndex: 1,
                  }}
                >
                  Giá trị cố định
                </Typography>
                <Box
                  sx={{
                    bgcolor: "background.paper",
                    p: "2px 4px",
                    display: "flex",
                    alignItems: "center",
                    borderRadius: 2,
                  }}
                >
                  <InputBase
                    value={fixedValue}
                    onChange={(e) => setFixedValue(e.target.value)}
                    placeholder="Nhập giá trị và nhấn enter để thêm nhanh"
                    sx={{ flex: 1, px: 2 }}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") {
                        handleAddFixedValue();
                      }
                    }}
                  />
                  <Divider sx={{ height: 28, m: 0.5 }} orientation="vertical" />
                  <IconButton
                    color="primary"
                    sx={{ p: "10px" }}
                    aria-label="add-fixed-value"
                  >
                    <ControlPointOutlinedIcon onClick={handleAddFixedValue} />
                  </IconButton>
                </Box>
                <Box
                  sx={{
                    ml: 1,
                    mt: 1,
                    display: "flex",
                    alignItems: "center",
                    rowGap: 1,
                    flexWrap: "wrap",
                  }}
                >
                  Đã đặt:
                  {data.valueSet.map((v, index) => (
                    <Box key={v} sx={{ pl: 1 }}>
                      <Chip
                        label={v}
                        variant="outlined"
                        size="small"
                        onDelete={() => handleRemoveFixedValue(v)}
                      />
                      {index < data.valueSet.length - 1 && ", "}
                    </Box>
                  ))}
                </Box>
              </Stack>
            </Grid>
          </Grid>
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
            onClick={() => save(data)}
            sx={{
              borderRadius: 1,
            }}
          >
            Lưu nhóm
          </Button>
        </EditorActionBar>
      </Stack>
    </MutationOverlay>
  );
}
