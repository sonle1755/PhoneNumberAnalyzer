import { Grid, IconButton, Tooltip } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import ModeEditIcon from "@mui/icons-material/ModeEdit";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";

interface TableActionProps {
  onViewDetail: (id: string) => void;
  onDelete: (id: string) => void;
}
export function TableAction({ onViewDetail, onDelete }: TableActionProps) {
  return (
    <Grid>
      <Tooltip title="Edit">
        <IconButton aria-label="edit-pattern-template" onClick={onViewDetail}>
          <ModeEditIcon color="primary" />
        </IconButton>
      </Tooltip>
      <Tooltip title="Delete">
        <IconButton aria-label="delete">
          <DeleteIcon color="error" onClick={onDelete} />
        </IconButton>
      </Tooltip>
      <Tooltip title="More action">
        <IconButton aria-label="More action">
          <MoreHorizIcon />
        </IconButton>
      </Tooltip>
    </Grid>
  );
}
