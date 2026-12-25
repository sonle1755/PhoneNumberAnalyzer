import { Box, Button, TextField, Typography } from "@mui/material";
import { useState } from "react";
import { SAMPLE_INPUT } from "../constants";

interface AnalysisInputCardProps {
  onCancel: () => void;
  onSubmit: (input: string) => void;
  loading: boolean;
}
export function AnalysisInputCard({
  onCancel,
  onSubmit,
  loading,
}: AnalysisInputCardProps) {
  const [input, setInput] = useState<string>("");
  const [error, setError] = useState<string>("");

  function handleLoadSample() {
    setError("");
    setInput(SAMPLE_INPUT);
    onSubmit(SAMPLE_INPUT);
  }

  function handleCancel() {
    setInput("");
    setError("");
    onCancel();
  }
  function handleClick() {
    if (!input) {
      setError("Vui lòng nhập các số điện thoại cần phân tích!");
      return;
    }
    setError("");
    onSubmit(input);
  }
  return (
    <Box sx={{ p: 2, bgcolor: "background.paper", borderRadius: 1 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="h6">Danh sách số điện thoại</Typography>
        <Typography variant="subtitle1">
          Mỗi số một dòng hoặc cách nhau bằng dấu phẩy
        </Typography>
      </Box>
      <Box component="form" noValidate autoComplete="off" sx={{ mt: 1 }}>
        <TextField
          multiline
          fullWidth
          rows={6}
          value={input}
          disabled={loading}
          onChange={(e) => setInput(e.target.value)}
          sx={{ overflowY: "auto" }}
        />
      </Box>
      <Box
        sx={{
          mt: 2,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Box>
          {error && (
            <Typography variant="subtitle1" sx={{ color: "red" }}>
              {error}
            </Typography>
          )}
        </Box>
        <Box sx={{ gap: 1, display: "flex" }}>
          <Button
            variant="outlined"
            onClick={handleLoadSample}
            loading={loading}
          >
            Tải mẫu
          </Button>
          <Button variant="outlined" onClick={handleCancel} loading={loading}>
            Xóa
          </Button>
          <Button
            variant="contained"
            onClick={() => handleClick()}
            loading={loading}
          >
            Phân tích
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
