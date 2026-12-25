import { Navigate, useParams } from "react-router-dom";
import { PatternTemplateForm } from "../components/PatternTemplateForm";
import { Alert, CircularProgress } from "@mui/material";
import { routePaths } from "@/app/routePaths";
import { usePatternTemplate } from "../hooks/usePatternTemplate";
import { toPatternTemplateFormValues } from "../mappers/patternTemplateMapper";

export function PatternTemplateEditPage() {
  const { patternTemplateId } = useParams();

  if (!patternTemplateId) {
    return <Navigate to={routePaths.patternTemplates} replace />;
  }

  return <PatternTemplateEditContent patternTemplateId={patternTemplateId} />;
}

function PatternTemplateEditContent({
  patternTemplateId,
}: {
  patternTemplateId: string;
}) {
  const { data, error, isPending } = usePatternTemplate(patternTemplateId);

  if (isPending) return <CircularProgress />;
  else if (error)
    return (
      <Alert severity="error" sx={{ mb: 2 }}>
        Failed to fetch pattern template.
        <pre>{JSON.stringify(error.message, null, 2)}</pre>
      </Alert>
    );
  else if (!data) return <span>loading</span>;
  return (
    <PatternTemplateForm
      patternTemplateId={patternTemplateId}
      initialFormValues={toPatternTemplateFormValues(data)}
    />
  );
}
