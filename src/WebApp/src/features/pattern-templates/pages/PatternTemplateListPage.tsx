import {
  Box,
  Typography,
  Button,
  Stack,
  Divider,
  IconButton,
  InputBase,
  ToggleButton,
  ToggleButtonGroup,
  FormControl,
  MenuItem,
  Select,
} from "@mui/material";
import { generatePath, useNavigate } from "react-router-dom";
import PatternTemplateTable from "../components/PatternTemplateTable";
import { routePaths } from "@/app/routePaths";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import { useDeletePatternTemplate } from "../hooks/useRemovePatternTemplate";
import { useNotification } from "@/shared/providers/notification";
import { usePatternTemplates } from "../hooks/usePatternTemplates";
import { DialogProvider, useDialog } from "@/shared/providers/dialog";
import { useState } from "react";
import useDebounce from "@/shared/hooks/useDebounce";
import type { PatternTemplateSummary } from "@/client";

type SortDirection = "modify" | "name" | "score";
const SORT_OPTIONS = [
  { value: "modify", label: "Cập nhật gần nhất" },
  { value: "name", label: "Tên, A -> Z" },
  { value: "score", label: "Điểm số, cao -> thấp" },
] as const satisfies readonly { value: SortDirection; label: string }[];

type StatusFilter = "all" | "private" | "public" | "active";
const FILTER_OPTIONS = [
  { value: "all", label: "Tất cả" },
  { value: "private", label: "Riêng tư" },
  { value: "public", label: "Công khai" },
] as const satisfies readonly { value: StatusFilter; label: string }[];

export function PatternTemplateListPage() {
  const navigate = useNavigate();
  const dialog = useDialog();
  const { notify } = useNotification();
  const { data, isPending } = usePatternTemplates();
  const [sortCriteria, setSortCriteria] = useState<SortDirection>("modify");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const items = queryItems();

  function queryItems(): PatternTemplateSummary[] {
    let items: PatternTemplateSummary[] = [];

    if (!data) return items;

    items = data;

    switch (statusFilter) {
      case "private":
        items = items.filter((i) => !i.isPublic);
        break;
      case "public":
        items = items.filter((i) => i.isPublic);
        break;
      default:
        break;
    }

    if (debouncedSearchTerm)
      items = items.filter((i) =>
        i.name.toLowerCase().includes(debouncedSearchTerm.toLowerCase()),
      );

    switch (sortCriteria) {
      // case "modify":
      //   break;
      case "name":
        items = items.toSorted((a, b) => a.name.localeCompare(b.name));
        break;
      case "score":
        items = items.toSorted((a, b) => b.score - a.score);
        break;
      default:
        break;
    }
    return items;
  }

  const { mutateAsync: deletePatternTemplateAsync, isPending: isDeleting } =
    useDeletePatternTemplate();

  const isLoading = isPending || isDeleting;

  const handleConfirmDelete = async (id: string, name: string) => {
    const confirm = await dialog.confirm({
      title: `Xác nhận xóa Mẫu ${name}!`,
      message: `Xóa Mẫu ${name} sẽ xóa luôn các nhóm/quy tắc thuộc nhóm này và có thể sẽ ảnh hưởng tới dữ liêu cũ!`,
      destructive: true,
    });

    if (!confirm) return;

    await deletePatternTemplateAsync(id);
    notify(`Thành công xóa Mẫu ${name}`);
  };

  const handleViewItemDetail = (id: string) => {
    navigate(
      generatePath(routePaths.patternTemplateEdit, { patternTemplateId: id }),
    );
  };

  return (
    <DialogProvider>
      <Stack sx={{ mx: 4, mt: 2 }}>
        <Box sx={{ display: "grid", gridTemplateColumns: "1fr 240px", my: 1 }}>
          <Typography variant="h4">Danh sách các Mẫu</Typography>
          <Button
            size="small"
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => navigate(routePaths.patternTemplateCreate)}
            disableElevation={false}
            sx={{
              borderRadius: 1,
              boxShadow: (theme) => theme.shadows[1],
              alignSelf: "center",
              justifySelf: "flex-end",
            }}
          >
            Tạo mẫu mới
          </Button>
        </Box>

        <Divider />

        <Box
          sx={{
            my: 2,
            gap: 1,
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
          }}
        >
          <Box
            sx={{
              width: 400,
              display: "flex",
              alignItems: "center",
              bgcolor: "background.paper",
              borderRadius: 1,
            }}
          >
            <IconButton aria-label="search-input">
              <SearchIcon />
            </IconButton>
            <InputBase
              size="small"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              sx={{ ml: 1, flex: 1 }}
              placeholder="Tìm kiếm bằng tên"
              inputProps={{ "aria-label": "Tìm kiếm bằng tên" }}
            />
          </Box>
          <Box sx={{ flexGrow: 1 }}>
            <ToggleButtonGroup
              size="small"
              value={statusFilter}
              onChange={(_, value) => setStatusFilter(value)}
              color="primary"
              exclusive
              aria-label="Platform"
              sx={{ bgcolor: "background.paper" }}
            >
              {FILTER_OPTIONS.map((opt) => (
                <ToggleButton value={opt.value}>{opt.label}</ToggleButton>
              ))}
            </ToggleButtonGroup>
          </Box>
          <FormControl
            size="small"
            sx={{
              justifySelf: "end",
              bgcolor: "background.paper",
            }}
          >
            <Select
              id="sorting-select"
              value={sortCriteria}
              onChange={(e) => setSortCriteria(e.target.value)}
              sx={{ height: "100%" }}
            >
              {SORT_OPTIONS.map((opt) => {
                return <MenuItem value={opt.value}>{opt.label}</MenuItem>;
              })}
            </Select>
          </FormControl>
        </Box>

        <Box sx={{ width: "100%", overflow: "auto" }}>
          <PatternTemplateTable
            data={items}
            isLoading={isLoading}
            onViewItemDetail={(id) => handleViewItemDetail(id)}
            onDeleteItem={(id, name) => handleConfirmDelete(id, name)}
          />
        </Box>
      </Stack>
    </DialogProvider>
  );
}
