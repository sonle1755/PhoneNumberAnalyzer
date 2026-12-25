import {
  type FengShuiAnalysisResult,
  type PatternTemplateDefinition,
  type PhoneAnalysisResult,
} from "@/client";
import { Box, Chip, Stack, Typography, type ChipProps } from "@mui/material";
import { DataGrid, type GridColDef } from "@mui/x-data-grid";
import { EmptyData } from "@/shared/components/EmptyData";
import { FEUNG_SHUI_ELEMENT_STYLES } from "../constants";

interface ScoreChipProps extends Omit<ChipProps, "color"> {
  score: number;
}

const getScoreColor = (score: number): string => {
  const normalizedScore = Math.max(0, Math.min(100, score));
  const hue = (normalizedScore / 100) * 120;
  return `hsl(${hue}, 70%, 40%)`;
};

function ScoreChip({ score, label, sx, ...props }: ScoreChipProps) {
  const normalizedScore = Math.max(0, Math.min(100, score));
  const color = getScoreColor(normalizedScore);

  return (
    <Chip
      {...props}
      label={label}
      sx={{
        backgroundColor: color,
        color: "#fff",
        fontWeight: 600,
        ...sx,
      }}
    />
  );
}

function FengShuiFiveElementCell({
  data,
}: {
  data: FengShuiAnalysisResult | null;
}) {
  if (!data) return;
  const { label, color, bg, fg } = FEUNG_SHUI_ELEMENT_STYLES[data.element];
  return (
    <Stack>
      <Chip
        size="small"
        label={label}
        icon={
          <Box
            sx={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              bgcolor: color,
              ml: "8px !important",
            }}
          />
        }
        sx={{ bgcolor: bg, color: fg, fontWeight: 600, borderRadius: 2 }}
      />
    </Stack>
  );
}

const columns: GridColDef<PhoneAnalysisResult>[] = [
  {
    field: "index",
    headerName: "#",
    maxWidth: 40,
    renderCell: (params) =>
      params.api.getRowIndexRelativeToVisibleRows(params.id) + 1,
  },
  {
    field: "normalized",
    headerName: "SĐT",
    width: 140,
    valueGetter: (_value, row) => row.normalized ?? row.original[0],
  },
  {
    field: "matchedPatterns",
    headerName: "Loại sim",
    flex: 1,
    renderCell: (params) => (
      <Stack direction="row" spacing={1}>
        {params.row.isValidPhoneNumber ? (
          params.row.matchedPatterns.map(
            (pattern: PatternTemplateDefinition) => (
              <ScoreChip
                key={pattern.id}
                label={pattern.name}
                score={pattern.score}
              />
            ),
          )
        ) : (
          <Chip label="Không phải sđt" size="small" />
        )}
      </Stack>
    ),
  },
  {
    field: "totalScore",
    headerName: "Tổng điểm",
    align: "center",
    width: 120,
  },
  {
    field: "element",
    headerName: "Mệnh",
    headerAlign: "center",
    align: "center",
    width: 80,
    renderCell: (params) => (
      <FengShuiFiveElementCell data={params.row.fengShuiAnalysisResult} />
    ),
  },
  {
    field: "digitSum",
    headerName: "Nút",
    align: "center",
    width: 40,
    valueGetter: (_value, row) => row.fengShuiAnalysisResult?.digitSum,
  },
];

interface AnalysisResultCardProps {
  data: PhoneAnalysisResult[];
  isLoading: boolean;
}
export function AnalysisResultCard({
  data,
  isLoading,
}: AnalysisResultCardProps) {
  return (
    <Stack
      sx={{
        flex: 1,
        minHeight: 0,
        overflowY: "hidden",
        bgcolor: "background.paper",
        borderRadius: 1,
      }}
    >
      <Stack sx={{ p: 2, flexShrink: 0 }}>
        <Typography variant="h6">Kết quả</Typography>
      </Stack>

      <Stack sx={{ flex: 1, minHeight: 0, overflow: "auto" }}>
        <DataGrid
          rows={data}
          columns={columns}
          loading={isLoading}
          getRowId={(row) => row.original.join("-")}
          getRowHeight={() => "auto"}
          disableRowSelectionOnClick
          hideFooter
          sx={{
            border: 0,
            borderRadius: 0,
            borderTop: "1px solid",
            borderColor: "divider",
            "& .MuiDataGrid-cell": {
              py: 2,
              alignItems: "center",
              display: "flex",
            },
          }}
          slots={{
            noRowsOverlay: () => (
              <EmptyData text="Trống! Nhập vào danh sách sđt bên trên và nhấn nút Phân tích." />
            ),
          }}
        />
      </Stack>
    </Stack>
  );
}
