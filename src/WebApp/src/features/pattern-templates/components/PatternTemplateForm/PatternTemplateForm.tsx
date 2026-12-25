import { Stack, Box } from "@mui/material";
import { PatternTreeView } from "./components/PatternTreeView";
import { PatternFormHeader } from "./components/PatternFormHeader";
import type { PatternTemplateFormValues } from "../../types/PatternTemplateFormValues";
import { usePatternTemplateFormState } from "./hooks/usePatternTemplateFormState";
import { Outlet, useParams } from "react-router-dom";
import { MutationOverlay } from "@/shared/components/MutationOverlay";
import { PatternTemplateFormContext } from "./PatternTemplateFormContext";

interface PatternTemplateFormProps {
  initialFormValues: PatternTemplateFormValues;
  patternTemplateId?: string;
}

export function PatternTemplateForm({
  initialFormValues,
  patternTemplateId,
}: PatternTemplateFormProps) {
  const { groupId, ruleId } = useParams();
  const ctxValue = usePatternTemplateFormState(
    initialFormValues,
    patternTemplateId,
  );
  return (
    <PatternTemplateFormContext value={ctxValue}>
      <MutationOverlay mutationKey={["pattern-template"]}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "1fr 320px",
            gridTemplateRows: "minmax(0, 1fr)",
            overflow: "hidden",
            height: "100vh",
          }}
        >
          <Stack>
            <PatternFormHeader />
            <Outlet />
          </Stack>
          <PatternTreeView
            patternTemplateId={patternTemplateId}
            groupId={groupId}
            ruleId={ruleId}
          />
        </Box>
      </MutationOverlay>
    </PatternTemplateFormContext>
  );
}
