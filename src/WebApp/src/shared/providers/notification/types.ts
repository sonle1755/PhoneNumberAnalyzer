import type { AlertColor } from "@mui/material";

export type NotifyFn = (message: string, severity?: AlertColor) => void;
