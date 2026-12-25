import { Grid } from "@mui/material";
import type { ReactNode } from "react";

interface EditorActionBarProps {
  children: ReactNode;
}

export function EditorActionBar({ children }: EditorActionBarProps) {
  return (
    <Grid
      container
      sx={{
        px: 4,
        py: 2,
        gap: 1,
        justifyContent: "flex-end",
        boxShadow: "0 -4px 6px -4px rgba(0, 0, 0, 0.2)",
        display: "flex",
        flexShrink: 0,
      }}
    >
      {children}
    </Grid>
  );
}
