
"use client";

import {
  createContext,
  useContext,
  useState,
  useRef,
  useCallback,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

import Toast from "./Toast";

import type {
  ToastContextValue,
  ToastInput,
  ToastItem,
  ToastVariant,
} from "./types";

import styles from "./Toast.module.css";

const MAX_VISIBLE_TOASTS = 3;

const DEFAULT_DURATIONS: Record<ToastVariant, number> = {
  success: 5000,
  error: 0,
  warning: 0,
  info: 6000,
};

const ToastContext =
  createContext<ToastContextValue | null>(null);

interface ToastProviderProps {
  children: ReactNode;
}

/* Отслеживание открытых диалогов */

function subscribeToDialogs(
  onStoreChange: () => void,
) {
  const observer = new MutationObserver(
    onStoreChange,
  );

  observer.observe(document.body, {
    attributes: true,
    attributeFilter: ["open"],
    childList: true,
    subtree: true,
  });

  return () => observer.disconnect();
}

function getDialogSnapshot(): boolean {
  return Boolean(
    document.querySelector("dialog:modal"),
  );
}

function getServerDialogSnapshot(): boolean {
  return false;
}

/* Область отображения уведомлений */

interface ToastViewportProps {
  toasts: readonly ToastItem[];
  onDismiss: (id: string) => void;
}

function ToastViewport({
                         toasts,
                         onDismiss,
                       }: ToastViewportProps) {
  const hasOpenDialog = useSyncExternalStore(
    subscribeToDialogs,
    getDialogSnapshot,
    getServerDialogSnapshot,
  );

  const visibleToasts = hasOpenDialog
    ? []
    : toasts.slice(0, MAX_VISIBLE_TOASTS);

  return (
    <>
      {/* Области для программ экранного чтения */}

      <div
        className={styles.srOnly}
        role="status"
        aria-atomic="false"
        aria-relevant="additions"
      >
        {visibleToasts
          .filter((toast) => toast.variant !== "error")
          .map((toast) => (
            <div key={toast.id}>
              {toast.title}. {toast.description}
            </div>
          ))}
      </div>

      <div
        className={styles.srOnly}
        role="alert"
        aria-atomic="false"
        aria-relevant="additions"
      >
        {visibleToasts
          .filter((toast) => toast.variant === "error")
          .map((toast) => (
            <div key={toast.id}>
              {toast.title}. {toast.description}
            </div>
          ))}
      </div>

      {/* Видимые уведомления */}

      {visibleToasts.length > 0 && (
        <ul
          className={styles.viewport}
          aria-label="Уведомления"
          role="list"
        >
          {visibleToasts.map((toast) => (
            <Toast
              key={toast.id}
              toast={toast}
              onDismiss={onDismiss}
            />
          ))}
        </ul>
      )}
    </>
  );
}

/* Провайдер уведомлений */

export default function ToastProvider({
                                        children,
                                      }: ToastProviderProps) {
  const [toasts, setToasts] =
    useState<ToastItem[]>([]);

  const nextId = useRef(0);

  const show = useCallback(
    (input: ToastInput): string => {
      nextId.current += 1;

      const id = `toast-${nextId.current}`;

      const requestedDuration =
        input.duration ??
        DEFAULT_DURATIONS[input.variant];

      const duration =
        Number.isFinite(requestedDuration) &&
        requestedDuration >= 0
          ? Math.min(
            Math.round(requestedDuration),
            2_147_483_647,
          )
          : DEFAULT_DURATIONS[input.variant];

      const toast: ToastItem = {
        id,
        variant: input.variant,
        title: input.title,
        description: input.description,
        duration,
      };

      setToasts((current) => [
        ...current,
        toast,
      ]);

      return id;
    },
    [],
  );

  const dismiss = useCallback((id: string) => {
    setToasts((current) =>
      current.filter((toast) => toast.id !== id),
    );
  }, []);

  const clear = useCallback(() => {
    setToasts([]);
  }, []);

  const contextValue = useMemo<ToastContextValue>(
    () => ({
      show,
      dismiss,
      clear,

      success: (title, description, options) =>
        show({
          ...options,
          variant: "success",
          title,
          description,
        }),

      error: (title, description, options) =>
        show({
          ...options,
          variant: "error",
          title,
          description,
        }),

      warning: (title, description, options) =>
        show({
          ...options,
          variant: "warning",
          title,
          description,
        }),

      info: (title, description, options) =>
        show({
          ...options,
          variant: "info",
          title,
          description,
        }),
    }),
    [show, dismiss, clear],
  );

  return (
    <ToastContext.Provider value={contextValue}>
      {children}

      <ToastViewport
        toasts={toasts}
        onDismiss={dismiss}
      />
    </ToastContext.Provider>
  );
}

/* Пользовательский хук */

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error(
      "useToast должен использоваться внутри ToastProvider",
    );
  }

  return context;
}
