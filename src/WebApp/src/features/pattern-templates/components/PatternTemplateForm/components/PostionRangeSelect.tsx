import {
  Box,
  ButtonBase,
  Grid,
  Stack,
  Typography,
  type SxProps,
  type Theme,
} from "@mui/material";
import { lighten, useTheme } from "@mui/material/styles";
import { useState } from "react";
import { generateNumberRange } from "@/utils/arrayUtils";
import { intersection } from "@/utils/setUtils";
import type { NumberSegmentDetail } from "@/client";

interface PositionRangeSelectProps {
  ranges: NumberSegmentDetail[];
  onChange: (ranges: NumberSegmentDetail[]) => void;
}
export function PostionRangeSelect({
  ranges,
  onChange,
}: PositionRangeSelectProps) {
  const theme = useTheme();
  const selectedPositions: ReadonlySet<number> = new Set<number>(
    ranges
      .map((r) => generateNumberRange(r.startAt, r.startAt + r.length - 1))
      .flat(),
  );
  const [isSelecting, setIsSelecting] = useState<boolean>(false);
  const [startPosition, setStartPosition] = useState<number | null>(null);
  const [stopPosition, setStopPosition] = useState<number | null>(null);
  const draftPosRange =
    startPosition && stopPosition
      ? generateNumberRange(startPosition, stopPosition)
      : [];
  const draftPosRangeLabel = draftPosRange.length
    ? `${Math.min(...draftPosRange)} ${draftPosRange.length > 1 ? "tới " + Math.max(...draftPosRange) : ""}`
    : "Giữ chuột trái và kéo tới vị trí muốn chọn";

  const posSx = (posIndex: number): SxProps<Theme> => {
    return {
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      minHeight: 120,
      minWidth: 10,
      border: 1,
      borderColor: "divider",
      borderRadius: 2,
      "&:hover": {
        borderColor: "primary.main",
      },
      mr:
        posIndex > 0 && [3, 6].includes(posIndex) ? 6 : posIndex === 9 ? 0 : 1,
      ...((draftPosRange.includes(posIndex) || posIndex === startPosition) && {
        bgcolor: lighten(theme.palette.primary.main, 0.8),
      }),
      ...(selectedPositions.has(posIndex) && {
        bgcolor: theme.palette.primary.main,
        color: "white",
      }),
    };
  };

  const onMouseUpPosBox = (posIndex: number) => {
    if (!startPosition || stopPosition) return;

    const positions = new Set(generateNumberRange(startPosition, posIndex));
    if (intersection(selectedPositions, positions).size === 0) {
      setStopPosition(posIndex);
    }
  };

  const onMouseDownPosBox = (posIndex: number) => {
    setStartPosition(posIndex);
    setStopPosition(null);
  };

  const onMouseEnterPosBox = (posIndex: number) => {
    if (!isSelecting || selectedPositions.has(posIndex)) return;

    if (startPosition === null) return setStartPosition(posIndex);

    const positions = new Set(generateNumberRange(startPosition, posIndex));
    if (intersection(selectedPositions, positions).size === 0) {
      setStopPosition(posIndex);
    }
  };

  const resetDraftPositions = () => {
    setStartPosition(null);
    setStopPosition(null);
  };

  const handleAddPosition = () => {
    onChange([
      ...ranges,
      {
        startAt: Math.min(...draftPosRange),
        length: draftPosRange.length,
        isReference: false,
      } as NumberSegmentDetail,
    ]);
    resetDraftPositions();
  };

  return (
    <Grid container rowSpacing={1} columnSpacing={1}>
      <Grid
        container
        size={{ xs: 12, lg: "grow" }}
        wrap="nowrap"
        sx={{
          p: 2,
          borderRadius: 2,
          bgcolor: "background.paper",
          alignItems: "center",
          userSelect: "none",
        }}
        onMouseUp={() => setIsSelecting(false)}
        onMouseDown={() => setIsSelecting(true)}
        onMouseLeave={() => setIsSelecting(false)}
      >
        <Grid
          key={`pos-0`}
          size={1}
          sx={{
            ...posSx(0),
            bgcolor: "background.default",
            border: 0,
            mr: 4,
          }}
        >
          <Typography variant="h4">0</Typography>
          <Typography variant="subtitle1">vt 0</Typography>
        </Grid>
        {Array.from({ length: 9 }, (_, i) => (
          <Grid
            key={`pos-${i}`}
            size={1}
            sx={posSx(i + 1)}
            onMouseDown={() => onMouseDownPosBox(i + 1)}
            onMouseUp={() => onMouseUpPosBox(i + 1)}
            onMouseEnter={() => onMouseEnterPosBox(i + 1)}
          >
            <Typography variant="h4">{i + 1}</Typography>
            <Typography variant="subtitle1">vt {i + 1}</Typography>
          </Grid>
        ))}
      </Grid>
      <Grid
        size={{ xs: 12, lg: 2 }}
        sx={{ bgcolor: "background.paper", p: 2, borderRadius: 2 }}
      >
        <Stack spacing={1}>
          <Typography variant="subtitle2" sx={{ color: "rgba(0,0,0,0.5)" }}>
            Vị trí đã chọn
          </Typography>
          <Box
            sx={{
              border: "dotted 2px",
              borderRadius: 2,
              borderColor: "divider",
              alignContent: "center",
              justifyItems: "center",
            }}
          >
            {draftPosRange.length ? (
              <Typography variant="h5" sx={{ p: 1 }}>
                {draftPosRangeLabel}
              </Typography>
            ) : (
              <Typography variant="subtitle1" sx={{ p: 1 }}>
                Chưa chọn
              </Typography>
            )}
          </Box>
          <Typography
            variant="subtitle2"
            sx={{
              color: "rgba(0,0,0,0.5)",
            }}
          >
            {draftPosRange.length} chữ số
          </Typography>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "2fr 1fr",
              gap: "0.125rem",
              pt: 1,
            }}
          >
            <ButtonBase
              sx={{
                bgcolor: "primary.main",
                color: "white",
                border: 1,
                borderRadius: 1,
                borderColor: "divider",
                py: ".125rem",
              }}
              onClick={() => handleAddPosition()}
              disabled={!startPosition}
            >
              Thêm
            </ButtonBase>
            <ButtonBase
              sx={{
                border: 1,
                borderRadius: 1,
                borderColor: "divider",
                py: ".125rem",
              }}
              onClick={() => resetDraftPositions()}
              disabled={!startPosition}
            >
              Xóa
            </ButtonBase>
          </Box>
        </Stack>
      </Grid>
    </Grid>
  );
}
