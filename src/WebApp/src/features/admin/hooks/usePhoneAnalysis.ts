import { useMutation } from "@tanstack/react-query";
import { postPhoneAnalysis } from "../api/phoneAnalysisApi";

export function usePhoneAnalysis() {
  return useMutation({
    mutationFn: (phones: string[]) => postPhoneAnalysis(phones),
    onSuccess: () => { },
  });
}
