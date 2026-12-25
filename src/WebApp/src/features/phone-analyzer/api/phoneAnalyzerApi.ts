import { postApiPhoneAnalysis } from "@/client";
import type { PhoneAnalysisRequest, PhoneAnalysisResponse } from "@/client";

export async function analyzePhoneNumber(
  request: PhoneAnalysisRequest,
): Promise<PhoneAnalysisResponse> {
  const { data, error } = await postApiPhoneAnalysis({ body: request });
  if (!data || error) throw new Error("Failed to analyze!");
  return data;
}
