import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description: string;
  onConfirm: () => void;
  onCancel: () => void;
  onClose: () => void;
}
export function ConfirmDialog({
  open,
  title,
  description,
  onConfirm,
  onCancel,
  onClose,
}: ConfirmDialogProps) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
      role="alertdialog"
    >
      <DialogTitle id="alert-dialog-title">{title}</DialogTitle>
      <DialogContent>
        <DialogContentText id="alert-dialog-description">
          {description}
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button
          onClick={onCancel}
          autoFocus
          variant="contained"
          color="primary"
        >
          Hủy
        </Button>
        <Button onClick={onConfirm} variant="outlined" color="secondary">
          Xác nhận
        </Button>
      </DialogActions>
    </Dialog>
  );
}
