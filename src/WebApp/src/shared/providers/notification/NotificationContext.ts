import { createContext } from "react";
import type { NotifyFn } from "./types";

export const NotificationContext = createContext<{ notify: NotifyFn } | null>(
  null,
);
