import { useCallback, useMemo, useRef, useState } from "react";
import { DialogContext } from "./DialogContext";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";
import type { DialogApi, DialogState } from "./types";

export function DialogProvider({ children }: { children: React.ReactNode }) {
  const [dialog, setDialog] = useState<DialogState | null>(null);
  const [open, setOpen] = useState(false);
  const resolver = useRef<((result: boolean) => void) | null>(null);

  const show = useCallback((state: DialogState) => {
    resolver.current?.(false); // cancel any dialog still waiting
    setDialog(state);
    setOpen(true);
    return new Promise<boolean>((resolve) => {
      resolver.current = resolve;
    });
  }, []);

  const api = useMemo<DialogApi>(
    () => ({
      confirm: (options) => show({ ...options, showCancel: true }),
      alert: async (options) => {
        await show({ ...options, showCancel: false });
      },
    }),
    [show],
  );

  const close = (result: boolean) => {
    resolver.current?.(result);
    resolver.current = null;
    setOpen(false);
  };

  return (
    <DialogContext.Provider value={api}>
      {children}
      <Dialog open={open} onClose={() => close(false)} fullWidth maxWidth="xs">
        <DialogTitle>{dialog?.title}</DialogTitle>
        {dialog?.message && (
          <DialogContent>
            <DialogContentText>{dialog.message}</DialogContentText>
          </DialogContent>
        )}
        <DialogActions
          sx={{
            ml: "auto",
            gap: 1,
            flexDirection: dialog?.destructive ? "row-reverse" : "row",
          }}
        >
          {dialog?.showCancel && (
            <Button
              variant={dialog.destructive ? "contained" : "text"}
              onClick={() => close(false)}
            >
              {dialog.cancelText ?? "Hủy"}
            </Button>
          )}
          <Button
            variant={dialog?.destructive ? "outlined" : "contained"}
            color={dialog?.destructive ? "error" : "primary"}
            onClick={() => close(true)}
          >
            {dialog?.confirmText ?? "Xác nhận"}
          </Button>
        </DialogActions>
      </Dialog>
    </DialogContext.Provider>
  );
}
