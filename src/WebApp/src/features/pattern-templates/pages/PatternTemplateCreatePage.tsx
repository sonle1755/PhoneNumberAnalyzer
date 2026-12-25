import { PatternTemplateForm } from "../components/PatternTemplateForm";
import type { PatternTemplateFormValues } from "../types/PatternTemplateFormValues";
import { createEmptyGroup } from "../utils/PatternGroupDetailUtils";

function createEmptyFormValues(): PatternTemplateFormValues {
  const rootGroup = createEmptyGroup({ name: "Quy tắc" });
  return {
    generalInfo: {
      name: "",
      description: "",
      score: 10,
      isActive: true,
      isPublic: false,
    },
    groups: new Map([[rootGroup.id, rootGroup]]),
    rules: new Map(),
  };
}
export function PatternTemplateCreatePage() {
  const formValues = createEmptyFormValues();

  return <PatternTemplateForm initialFormValues={formValues} />;
}
