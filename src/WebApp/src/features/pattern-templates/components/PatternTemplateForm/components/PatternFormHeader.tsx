import { Box, Typography } from "@mui/material";
import { usePatternTemplateForm } from "../hooks/usePatternTemplateForm";

export function PatternFormHeader() {
  const { patternTemplateId, currentGeneralInfo } = usePatternTemplateForm();
  const breadcrumbTitle = `Mẫu số điện thoại / ${patternTemplateId ? "Chỉnh sửa" : "Tạo mới"}`;
  const formTitle = patternTemplateId ? currentGeneralInfo.name : "Tạo mẫu mới";
  return (
    <Box
      sx={{
        px: 4,
        py: 1,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderBottom: "solid 1px",
        borderColor: "divider",
        height: 80,
      }}
    >
      <Box>
        <Typography variant="subtitle1">{breadcrumbTitle} </Typography>
        <Typography variant="h5" sx={{ fontWeight: 700 }}>
          {formTitle}
        </Typography>
      </Box>
    </Box>
  );
}
