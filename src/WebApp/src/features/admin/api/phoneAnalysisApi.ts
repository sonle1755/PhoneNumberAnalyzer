import { postApiPhoneAnalysis, type PhoneAnalysisResponse } from "@/client";

export async function postPhoneAnalysis(
  phones: string[],
): Promise<PhoneAnalysisResponse> {
  const { data } = await postApiPhoneAnalysis({ body: { phones } });
  if (!data) throw new Error("Failed to analyze text!");
  return data;
}
