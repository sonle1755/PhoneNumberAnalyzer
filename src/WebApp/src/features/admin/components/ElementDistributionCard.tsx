import type { FengShuiElementStatsResponse } from "@/client";
import { Box, LinearProgress, Stack, Typography } from "@mui/material";
import { FEUNG_SHUI_ELEMENT_STYLES } from "../constants";

interface ElementDistributionCardProps {
  data: FengShuiElementStatsResponse;
}
export function ElementDistributionCard({
  data,
}: ElementDistributionCardProps) {
  const total = Object.values(data).reduce((acc, value) => acc + value, 0);

  return (
    <Box sx={{ borderRadius: 1, bgcolor: "background.paper", p: 2 }}>
      <Typography variant="h5" gutterBottom sx={{ fontWeight: 700 }}>
        Mệnh ngũ hành
      </Typography>
      <Stack spacing={1} sx={{ pt: 1 }}>
        {Object.values(FEUNG_SHUI_ELEMENT_STYLES).map(
          ({ key, label, color, iconPath }) => {
            const count = data[key] ?? 0;
            return (
              <Box
                key={key}
                sx={{
                  display: "grid",
                  gridTemplateColumns: "40px 60px 1fr 24px",
                  gap: 1.25,
                  alignItems: "center",
                }}
              >
                <Box
                  component="img"
                  src={iconPath}
                  sx={{
                    mx: "auto",
                    width: "auto",
                    height: 32,
                    objectFit: "fill",
                    display: "block",
                  }}
                />
                <Typography variant="h6">{label}</Typography>
                <LinearProgress
                  variant="determinate"
                  value={total ? (count / total) * 100 : 0}
                  aria-label={`${label} ${count}`}
                  sx={{
                    height: 8,
                    borderRadius: 4,
                    bgcolor: "action.hover",
                    "& .MuiLinearProgress-bar": {
                      borderRadius: 4,
                      bgcolor: color,
                    },
                  }}
                />
                <Typography variant="h6" align="right">
                  {count}
                </Typography>
              </Box>
            );
          },
        )}
      </Stack>
    </Box>
  );
}
