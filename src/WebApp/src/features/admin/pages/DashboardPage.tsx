import { Box, Grid, Stack, Typography } from "@mui/material";
import type {
  PhoneAnalysisResult,
  PhoneAnalysisSummaryResponse,
} from "@/client";
import { usePhoneAnalysis } from "../hooks/usePhoneAnalysis";
import { AnalysisResultCard } from "../components/AnalysisResultCard";
import { AnalysisInputCard } from "../components/AnalysisInputCard";
import { BatchSummaryCard } from "../components/BatchSummaryCard";
import { ElementDistributionCard } from "../components/ElementDistributionCard";

export function DashboardPage() {
  const { mutate, data, isPending, reset } = usePhoneAnalysis();
  const summary: PhoneAnalysisSummaryResponse = data?.summary ?? {
    totalCount: 0,
    valuableCount: 0,
    fengShuiElementStats: {
      metalCount: 0,
      woodCount: 0,
      waterCount: 0,
      fireCount: 0,
      earthCount: 0,
    },
  };

  const analysisResult: PhoneAnalysisResult[] = data?.items ?? [];

  function handleCancel() {
    reset();
  }
  function handleAnalyze(input: string) {
    mutate(
      input
        .split(/[\r\n,]+/)
        .map((item) => item.trim())
        .filter(Boolean),
    );
  }
  return (
    <Stack sx={{ px: 16, py: 4, height: "100vh" }} spacing={4}>
      <Box sx={{ flexShrink: 0 }}>
        <Typography variant="h4" sx={{ fontWeight: 700 }}>
          PHÂN TÍCH SỐ ĐIỆN THOẠI
        </Typography>
        <Typography variant="h6">
          Nhập danh sách các số điện thoại để phân tích loại số và mệnh ngũ hành
        </Typography>
      </Box>

      <Grid container columnSpacing={2} sx={{ height: "100%", minHeight: 0 }}>
        <Grid size={9} sx={{ display: "flex", height: "100%" }}>
          <Stack spacing={2} sx={{ flex: 1 }}>
            <Stack>
              <AnalysisInputCard
                onSubmit={handleAnalyze}
                onCancel={handleCancel}
                loading={isPending}
              />
            </Stack>
            <Stack sx={{ flex: 1, minHeight: 0 }}>
              <AnalysisResultCard data={analysisResult} isLoading={isPending} />
            </Stack>
          </Stack>
        </Grid>

        <Grid size={3}>
          <Stack spacing={2}>
            <BatchSummaryCard data={summary} />
            <ElementDistributionCard data={summary.fengShuiElementStats} />
          </Stack>
        </Grid>
      </Grid>
    </Stack>
  );
}
