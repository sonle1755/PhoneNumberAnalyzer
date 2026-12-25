import { useAuth } from "@/features/auth/hooks/useAuth";
import { ScrollToTop } from "@/shared/components/ScrollToTop";
import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  ListItemIcon,
} from "@mui/material";
import { Suspense } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { Logo } from "./components/Logo";
import { UserAvatar } from "./components/UserAvatar";
import SpaceDashboardOutlinedIcon from "@mui/icons-material/SpaceDashboardOutlined";
import LayersOutlinedIcon from "@mui/icons-material/LayersOutlined";
import NotificationsIconWithBadge from "./components/NotificationsIconWithBadge";
import { routePaths } from "../routePaths";
import { ErrorBoundary } from "react-error-boundary";
import { QueryErrorResetBoundary } from "@tanstack/react-query";
import { Spinner } from "./components/Spinner";
import ErrorFallback from "./components/ErrorFallback";
import { NotificationProvider } from "@/shared/providers/notification";
import { DialogProvider } from "@/shared/providers/dialog";

const navigationItems = [
  {
    label: "Dashboard",
    path: routePaths.admin,
    icon: <SpaceDashboardOutlinedIcon />,
  },
  {
    label: "Mẫu SĐT",
    path: routePaths.patternTemplates,
    icon: <LayersOutlinedIcon />,
  },
];

export function AppLayout() {
  const { user } = useAuth();

  return (
    <NotificationProvider>
      <DialogProvider>
        <Box
          sx={{
            height: "100vh",
            display: "grid",
            gridTemplateColumns: "200px 1fr",
          }}
        >
          <Box
            sx={{
              height: "100%",
              borderRight: "solid 1px",
              borderRightColor: "divider",
            }}
          >
            <List
              disablePadding
              sx={{
                display: "flex",
                flexDirection: "column",
                height: "100%",
                overflowX: "hidden",
                bgcolor: "rgba(0,0,0,0.06)",
              }}
            >
              <ListItem
                sx={{ p: 2, display: "grid", gridTemplateColumns: "1fr 30px" }}
              >
                <Logo fontSize={14} />
                <NotificationsIconWithBadge />
              </ListItem>

              {navigationItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  style={{ textDecoration: "none", color: "inherit" }}
                  end
                >
                  {({ isActive }) => (
                    <ListItem
                      key={item.path}
                      disablePadding
                      sx={{
                        ...(isActive && {
                          bgcolor: "background.paper",
                          "& .MuiListItemText-primary": {
                            fontWeight: 700,
                          },
                        }),
                      }}
                    >
                      <ListItemButton>
                        <ListItemIcon>{item.icon}</ListItemIcon>
                        <ListItemText primary={item.label} />
                      </ListItemButton>
                    </ListItem>
                  )}
                </NavLink>
              ))}

              <ListItem
                key="user-info"
                disablePadding
                sx={{
                  marginTop: "auto",
                  borderTop: "solid 1px",
                  borderTopColor: "divider",
                }}
              >
                <ListItemButton>
                  <ListItemIcon>
                    <UserAvatar />
                  </ListItemIcon>
                  <ListItemText
                    primary={user.firstName + " " + user.lastName}
                  />
                </ListItemButton>
              </ListItem>
            </List>
          </Box>
          <Box component="main" sx={{ overflow: "auto" }}>
            <ScrollToTop />
            <QueryErrorResetBoundary>
              {({ reset }) => (
                <ErrorBoundary
                  onReset={reset}
                  resetKeys={[location.pathname, location.search]}
                  fallbackRender={({ error, resetErrorBoundary }) => (
                    <ErrorFallback error={error} onRetry={resetErrorBoundary} />
                  )}
                >
                  <Suspense fallback={<Spinner />}>
                    <Outlet />
                  </Suspense>
                </ErrorBoundary>
              )}
            </QueryErrorResetBoundary>
          </Box>
        </Box>
      </DialogProvider>
    </NotificationProvider>
  );
}
