import { Box } from "@mui/material";
import emptyDataImg from "@/assets/no-data.svg";
import type { HTMLAttributes } from "react";

interface EmptyDataProps extends HTMLAttributes<HTMLDivElement> {
  text?: string;
}
export function EmptyData({ text }: EmptyDataProps) {
  return (
    <Box sx={{ textAlign: "center" }}>
      <Box
        component="img"
        src={emptyDataImg}
        alt="empty-target-ranges"
        sx={{
          mx: "auto",
          width: "auto",
          height: 260,
          objectFit: "fill",
          display: "block",
        }}
      />
      {text ?? "Không có dữ liệu!"}
    </Box>
  );
}
