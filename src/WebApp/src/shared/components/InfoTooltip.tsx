import { Tooltip } from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";

interface InfoTooltipProps {
  text: string;
}
export function InfoTooltip({ text }: InfoTooltipProps) {
  return (
    <Tooltip title={text}>
      <InfoIcon fontSize="inherit" />
    </Tooltip>
  );
}
