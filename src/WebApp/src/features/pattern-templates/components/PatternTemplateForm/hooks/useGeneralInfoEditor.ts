import { useCreatePatternTemplate } from "@/features/pattern-templates/hooks/useCreatePatternTemplate";
import { usePatternTemplateForm } from "./usePatternTemplateForm";
import { useUpdatePatternTemplate } from "@/features/pattern-templates/hooks/useUpdatePatternTemplate";

export function useGeneralInfoEditor() {
  const {
    patternTemplateId,
    currentGeneralInfo: data,
    setCurrentGeneralInfo: setData,
    resetCurrentGeneralInfo: undo,
    markGeneralInfoSaved: markSaved,
    isGeneralInfoDirty: isDirty,
  } = usePatternTemplateForm();

  const { mutateAsync: addPatternTemplateAsync, isPending: isCreating } =
    useCreatePatternTemplate();
  const { mutateAsync: updatePatternTemplateAsync, isPending: isUpdating } =
    useUpdatePatternTemplate();

  const isLoading = isCreating || isUpdating;

  async function save() {
    const payload = {
      name: data.name,
      score: data.score,
      description: data.description,
    };
    if (!patternTemplateId) {
      return await addPatternTemplateAsync(payload);
    }
    await updatePatternTemplateAsync({ patternTemplateId, payload });
    markSaved();
    return patternTemplateId;
  }

  return {
    data,
    setData,
    save,
    undo,
    isLoading,
    isDirty,
  };
}
