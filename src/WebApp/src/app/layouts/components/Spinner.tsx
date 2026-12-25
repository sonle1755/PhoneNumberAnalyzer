import { Backdrop, CircularProgress } from "@mui/material";

export function Spinner() {
  return (
    <Backdrop
      open
      sx={{
        zIndex: (theme) => theme.zIndex.modal + 1,
        color: "background.paper",
      }}
    >
      <CircularProgress color="inherit" />
    </Backdrop>
  );
}
