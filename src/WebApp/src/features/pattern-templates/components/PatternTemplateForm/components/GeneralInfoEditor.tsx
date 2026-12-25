import {
  Box,
  Button,
  Divider,
  Grid,
  lighten,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import { AppNumberField } from "@/shared/components/AppNumberField";
import { EditorActionBar } from "./EditorActionBar";
import AppTextField from "@/shared/components/AppTextField";
import { useGeneralInfoEditor } from "../hooks/useGeneralInfoEditor";
import { generatePath, useNavigate } from "react-router-dom";
import { routePaths } from "@/app/routePaths";
import { useNotification } from "@/shared/providers/notification";

export function GeneralInfoEditor() {
  const theme = useTheme();
  const navigate = useNavigate();
  const { notify } = useNotification();
  const { data, setData, save, undo, isLoading, isDirty } =
    useGeneralInfoEditor();

  async function handleSave() {
    const patternTemplateId = await save();
    notify("Tạo mới thành công!");
    navigate(generatePath(routePaths.groupRoot, { patternTemplateId }));
  }

  return (
    <Stack spacing={1} sx={{ flex: 1 }}>
      <Box
        sx={{
          pl: 4,
          py: 4,
          display: "grid",
          gridTemplateColumns: "32px 1fr",
          columnGap: 1,
          borderBottom: "solid 1px",
          borderColor: "divider",
          flexShrink: 0,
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
          <InfoOutlinedIcon />
        </Box>
        <Stack spacing={1}>
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            Thông tin chung
          </Typography>
          <Typography variant="subtitle2">
            Tên, điểm số và mô tả. Các quy tắc có thể được chỉnh sửa từ bảng cấu
            trúc sau khi đã tạo mẫu.
          </Typography>
        </Stack>
      </Box>

      <Stack
        spacing={1}
        sx={{
          px: 4,
          pt: 2,
          flex: 1,
        }}
      >
        <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
          Chi tiết
        </Typography>
        <Divider />
        <Grid container spacing={4} sx={{ pt: 2 }}>
          <Grid size={8}>
            <AppTextField
              value={data.name}
              size="small"
              label="Tên"
              required
              fullWidth
              onChange={(e) => setData({ ...data, name: e.target.value })}
            />
          </Grid>
          <Grid size={4}>
            <AppNumberField
              label="Điểm số"
              required
              min={10}
              fullWidth
              max={100}
              disabled={isLoading}
              value={data.score}
              onValueChange={(value) => setData({ ...data, score: value || 0 })}
            />
          </Grid>
          <Grid size={12} sx={{ pb: 4 }}>
            <AppTextField
              value={data.description}
              size="small"
              label="Mô tả"
              required
              fullWidth
              multiline
              minRows={6}
              onChange={(e) =>
                setData({ ...data, description: e.target.value })
              }
            />
          </Grid>
        </Grid>
      </Stack>

      <EditorActionBar>
        <Grid container spacing={2} sx={{ ml: "auto" }}>
          <Button
            size="small"
            variant="outlined"
            disabled={!isDirty}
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
            onClick={handleSave}
            disabled={!isDirty}
            loading={isLoading}
            sx={{
              borderRadius: 1,
            }}
          >
            Lưu mẫu
          </Button>
        </Grid>
      </EditorActionBar>
    </Stack>
  );
}
