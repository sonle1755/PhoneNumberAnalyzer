import type { PhoneAnalysisSummaryResponse } from "@/client";
import { Box, Divider, Grid, Stack, Typography } from "@mui/material";

interface BatchSummaryCardProps {
  data: PhoneAnalysisSummaryResponse;
}
export function BatchSummaryCard({ data }: BatchSummaryCardProps) {
  return (
    <Box sx={{ p: 2, bgcolor: "background.paper", borderRadius: 1 }}>
      <Grid container columns={13} rowSpacing={2} columnSpacing={4}>
        <Grid size="grow">
          <Stack>
            <Typography variant="h6">Phân tích</Typography>
            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              {data.totalCount}
            </Typography>
          </Stack>
        </Grid>
        <Divider orientation="vertical" flexItem />

        <Grid size="grow">
          <Stack>
            <Typography variant="h6">Có giá trị</Typography>
            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              {data.valuableCount}
            </Typography>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
}
