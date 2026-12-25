import { Box, Button } from "@mui/material";

interface ErrorFallbackProps {
  error: unknown;
  onRetry: () => void;
}

function getStatus(error: unknown): number | undefined {
  if (typeof error === "object" && error !== null) {
    // axios: error.response.status, custom ApiError: error.status
    const e = error as { status?: number; response?: { status?: number } };
    return e.status ?? e.response?.status;
  }
}

export default function ErrorFallback({ error, onRetry }: ErrorFallbackProps) {
  const status = getStatus(error);

  const title =
    status === 404
      ? "Not found"
      : status === 403
        ? "Access denied"
        : "Something went wrong";

  const message =
    status === 404
      ? "The item you're looking for doesn't exist or was removed."
      : status === 403
        ? "You don't have permission to view this."
        : "An unexpected error occurred. Please try again.";

  return (
    <Box style={{ padding: 24, textAlign: "center" }}>
      <h2>{title}</h2>
      <p>{message}</p>
      {status !== 404 && status !== 403 && (
        <Button onClick={onRetry} variant="contained">
          Try again
        </Button>
      )}
    </Box>
  );
}
