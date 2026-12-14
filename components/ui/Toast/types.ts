
export type ToastVariant =
  | "success"
  | "error"
  | "warning"
  | "info";

export interface ToastOptions {
  duration?: number;
}

export interface ToastInput extends ToastOptions {
  variant: ToastVariant;
  title: string;
  description?: string;
}

export interface ToastItem {
  id: string;
  variant: ToastVariant;
  title: string;
  description?: string;
  duration: number;
}

type ToastMethod = (
  title: string,
  description?: string,
  options?: ToastOptions,
) => string;

export interface ToastContextValue {
  show: (toast: ToastInput) => string;

  success: ToastMethod;
  error: ToastMethod;
  warning: ToastMethod;
  info: ToastMethod;

  dismiss: (id: string) => void;
  clear: () => void;
}
