import type { ReactNode } from "react";

export type DialogOptions = {
  title: string;
  message?: ReactNode;
  confirmText?: string;
  cancelText?: string;
  destructive?: boolean;
};

export type DialogApi = {
  confirm: (options: DialogOptions) => Promise<boolean>;
  alert: (options: Omit<DialogOptions, "cancelText">) => Promise<void>;
};

export type DialogState = DialogOptions & { showCancel: boolean };
