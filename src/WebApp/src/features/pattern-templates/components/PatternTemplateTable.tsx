import { useMemo } from "react";
import { DataGrid } from "@mui/x-data-grid";
import type { GridColDef } from "@mui/x-data-grid";
import { Checkbox } from "@mui/material";
import type { PatternTemplateSummary } from "@/client";
import { TableAction } from "./TableAction";

interface PatternTemplateTableProps {
  data: PatternTemplateSummary[];
  isLoading: boolean;
  onViewItemDetail: (id: string) => void;
  onDeleteItem: (id: string, name: string) => void;
}

export default function PatternTemplateAdminPage({
  data,
  isLoading,
  onViewItemDetail,
  onDeleteItem,
}: PatternTemplateTableProps) {
  const columns: GridColDef<PatternTemplateSummary>[] = useMemo(
    () => [
      { field: "name", headerName: "Tên", flex: 2 },
      { field: "score", headerName: "Điểm số", flex: 1 },
      {
        field: "ruleStructure",
        headerName: "Cấu trúc",
        flex: 2,
        valueGetter: (_value, row) =>
          `${row.ruleCount} quy tắc | ${row.groupCount - 1} nhóm`,
      },
      {
        field: "isPublic",
        headerName: "Công khai",
        flex: 1,
        renderCell: (params) => <Checkbox checked={params.value} />,
      },
      {
        field: "isActive",
        headerName: "Đang hoạt động",
        flex: 1,
        renderCell: (params) => <Checkbox checked={params.value} />,
      },
      {
        field: "ownerName",
        headerName: "Người tạo",
        flex: 1,
      },
      {
        field: "action",
        headerName: "Thao tác",
        align: "right",
        sortable: false,
        width: 130,
        disableColumnMenu: true,
        renderCell: (params) => (
          <TableAction
            onViewDetail={() => onViewItemDetail(params.row.id)}
            onDelete={() => onDeleteItem(params.row.id, params.row.name)}
          />
        ),
      },
    ],
    [onViewItemDetail, onDeleteItem],
  );

  return (
    <DataGrid
      rows={data}
      columns={columns}
      getRowId={(row) => row.id}
      loading={isLoading}
      checkboxSelection
      disableRowSelectionOnClick
      autoHeight
      disableColumnMenu={true}
      hideFooter
      sx={{
        minWidth: 500,
        overflowX: "auto",
        border: 0,
      }}
    />
  );
}
