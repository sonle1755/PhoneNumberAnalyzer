import { createTheme } from "@mui/material/styles";
import type { } from "@mui/x-data-grid/themeAugmentation";

export const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#1e3560",
      contrastText: "#2c3244",
    },
    background: {
      default: "#E9E6E0",
      paper: "#f7f7f6",
    },
    text: {
      primary: "#2c3244",
    },
    divider: "rgba(0, 0, 0, 0.08)",
  },
  typography: {
    fontFamily: ["JetBrains Mono", "monospace"].join(","),
    fontSize: 14,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: "0",
          variants: [
            {
              props: { variant: "contained" },
              style: {
                backgroundColor: "#1e3560",
                color: "white",
                fontWeight: 400,
                fontSize: 14,
                boxShadow: "none",
                "&:hover": {
                  boxShadow: "none",
                  backgroundColor: "#162848",
                },
              },
            },
            {
              props: { variant: "outlined" },
              style: {
                border: "solid 1px rgba(0, 0, 0, 0.18)",
                color: "rgba(0, 0, 0, 0.65)",
                fontWeight: 400,
                fontSize: 14,
                "&:hover": {
                  color: "rgba(0, 0, 0, 0.75)",
                  border: "solid 1px rgba(0, 0, 0, 0.4)",
                },
              },
            },
            {
              props: { variant: "text" },
              style: {
                color: "#2c3244",
                fontWeight: 400,
                fontSize: 14,
              },
            },
          ],
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          "&.Mui-focusVisible": {
            outline: "none",
            backgroundColor: "transparent",
          },
          "& .MuiInputBase-root": {
            // height: 40,
            backgroundColor: "#f7f7f6",
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "rgba(0, 0, 0, 0.23)",
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "rgba(0, 0, 0, 0.23)",
            borderWidth: 1,
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "rgba(0, 0, 0, 0.23)",
          },
        },
      },
    },

    MuiInputLabel: {
      styleOverrides: {
        root: { "&.Mui-focused": { color: "rgba(0, 0, 0, 0.6)" } },
      },
    },
    MuiDataGrid: {
      styleOverrides: {
        root: {
          fontSize: 16,
          "& .MuiDataGrid-footerContainer": {
            bgcolor: "background.default",
          },
          "& .MuiDataGrid-cell:focus": {
            outline: "none",
          },
          "& .MuiDataGrid-cell:focus-within": {
            outline: "none",
          },
        },
      },
    },
  },
});
