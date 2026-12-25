import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { Backdrop, CircularProgress } from "@mui/material";

export default function ProtectedRoute() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading)
    return (
      <Backdrop
        open={true}
        sx={(theme) => ({
          zIndex: theme.zIndex.modal + 1,
        })}
      >
        <CircularProgress />
        {JSON.stringify(isLoading)}
      </Backdrop>
    );

  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}
