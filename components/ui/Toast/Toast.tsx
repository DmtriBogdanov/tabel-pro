
"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  CheckCircle2,
  CircleX,
  TriangleAlert,
  Info,
  X,
  type LucideIcon,
} from "lucide-react";

import Button from "@/components/ui/Button";

import type {
  ToastItem,
  ToastVariant,
} from "./types";

import styles from "./Toast.module.css";

interface ToastProps {
  toast: ToastItem;
  onDismiss: (id: string) => void;
}

const toastIcons: Record<ToastVariant, LucideIcon> = {
  success: CheckCircle2,
  error: CircleX,
  warning: TriangleAlert,
  info: Info,
};

export default function Toast({
                                toast,
                                onDismiss,
                              }: ToastProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const isPaused = isHovered || isFocused;

  const Icon = toastIcons[toast.variant];

  useEffect(() => {
    if (toast.duration === 0 || isPaused) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      onDismiss(toast.id);
    }, toast.duration);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [
    toast.id,
    toast.duration,
    isPaused,
    onDismiss,
  ]);

  return (
    <li
      className={styles.toast}
      data-variant={toast.variant}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={(event) => {
        if (
          !event.currentTarget.contains(
            event.relatedTarget,
          )
        ) {
          setIsFocused(false);
        }
      }}
    >
      <div
        className={styles.icon}
        aria-hidden="true"
      >
        <Icon size={20} strokeWidth={1.8} />
      </div>

      <div className={styles.content}>
        <p className={styles.title}>
          {toast.title}
        </p>

        {toast.description && (
          <p className={styles.description}>
            {toast.description}
          </p>
        )}
      </div>

      <Button
        variant="ghost"
        size="sm"
        iconOnly
        className={styles.closeButton}
        aria-label={`Закрыть уведомление: ${toast.title}`}
        title="Закрыть уведомление"
        onClick={() => onDismiss(toast.id)}
      >
        <X />
      </Button>
    </li>
  );
}
