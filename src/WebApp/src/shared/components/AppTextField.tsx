import { forwardRef } from "react";
import TextField, { type TextFieldProps } from "@mui/material/TextField";

const fieldStyle = {
  "& .MuiFormLabel-asterisk": { color: "error.main" },
  // take the label out of its floating position
  "& .MuiInputLabel-root": {
    position: "static" as const,
    transform: "none",
    maxWidth: "100%",
    mb: 0.5,
    color: "black",
  },
  // standard variant reserves space for a floating label
  "& label + .MuiInput-root": { mt: 0 },
  // remove the gap in the outlined border
  "& .MuiOutlinedInput-notchedOutline": { top: 0 },
  "& .MuiOutlinedInput-notchedOutline legend": { display: "none" },
};

const AppTextField = forwardRef<HTMLDivElement, TextFieldProps>(
  function AppTextField({ sx, slotProps, ...props }, ref) {
    return (
      <TextField
        ref={ref}
        {...props}
        slotProps={{
          ...slotProps,
          // shrink keeps the placeholder visible
          inputLabel: { ...slotProps?.inputLabel, shrink: true },
        }}
        sx={[fieldStyle, ...(Array.isArray(sx) ? sx : [sx])]}
      />
    );
  },
);

export default AppTextField;
