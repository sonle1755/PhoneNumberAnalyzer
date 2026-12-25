import { useIsMutating, type MutationKey } from "@tanstack/react-query";
import { Backdrop, Box, CircularProgress } from "@mui/material";
import type { ReactNode } from "react";

type MutationOverlayProps = {
  children: ReactNode;
  mutationKey?: MutationKey; // omit to react to every mutation
};

export function MutationOverlay({
  children,
  mutationKey,
}: MutationOverlayProps) {
  const count = useIsMutating(mutationKey ? { mutationKey } : undefined);
  const loading = count > 0;

  return (
    <Box
      sx={{
        position: "relative",
        flex: 1,
        display: "flex",
        flexDirection: "column",
        minHeight: 0,
      }}
    >
      <Box
        inert={loading}
        aria-busy={loading}
        sx={{ flex: 1, display: "flex", flexDirection: "column", minHeight: 0 }}
      >
        {children} {/* your Stack keeps flex: 1 */}
      </Box>
      <Backdrop
        open={loading}
        sx={{
          position: "absolute",
          zIndex: (theme) => theme.zIndex.drawer + 1,
          backgroundColor: "rgba(255, 255, 255, 0.4)",
          backdropFilter: "blur(3px)",
        }}
      >
        <CircularProgress />
      </Backdrop>
    </Box>
  );
}
