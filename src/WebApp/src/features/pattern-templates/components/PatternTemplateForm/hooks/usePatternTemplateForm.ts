import { useContext } from "react";
import {
  PatternTemplateFormContext,
  type PatternTemplateFormContextValue,
} from "../PatternTemplateFormContext";

export function usePatternTemplateForm(): PatternTemplateFormContextValue {
  const ctx = useContext(PatternTemplateFormContext);
  if (!ctx) {
    throw new Error(
      "usePatternTemplateForm must be used within PatternTemplateForm",
    );
  }
  return ctx;
}
