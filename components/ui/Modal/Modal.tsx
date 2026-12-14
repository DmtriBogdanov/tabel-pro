
"use client";

import {
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
  type SyntheticEvent,
  useId,
  useLayoutEffect,
  useRef,
} from "react";

import {X} from "lucide-react";

import Button from "@/components/ui/Button";

import styles from "./Modal.module.css";

export type ModalSize =
  | "sm"
  | "md"
  | "lg"
  | "xl";

export interface ModalProps {
  open: boolean;
  onClose: () => void;

  title: string;
  description?: string;

  size?: ModalSize;

  children: ReactNode;
  footer?: ReactNode;

  closeOnEscape?: boolean;
  closeOnBackdrop?: boolean;
  closeDisabled?: boolean;

  className?: string;
}

export default function Modal({
                                open,
                                onClose,
                                title,
                                description,
                                size = "md",
                                children,
                                footer,
                                closeOnEscape = true,
                                closeOnBackdrop = true,
                                closeDisabled = false,
                                className,
                              }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const backdropPointerDown = useRef(false);

  const generatedId = useId();

  const titleId = `${generatedId}-title`;
  const descriptionId = `${generatedId}-description`;

  useLayoutEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    if (open && !dialog.open) {
      dialog.showModal();
    }

    if (!open && dialog.open) {
      dialog.close();
    }

    return () => {
      if (dialog.open) {
        dialog.close();
      }
    };
  }, [open]);

  function requestClose() {
    if (!closeDisabled) {
      onClose();
    }
  }

  function handleCancel(
    event: SyntheticEvent<HTMLDialogElement>,
  ) {
    event.preventDefault();

    if (closeOnEscape) {
      requestClose();
    }
  }

  function isBackdrop(
    event:
      | MouseEvent<HTMLDialogElement>
      | PointerEvent<HTMLDialogElement>,
  ) {
    if (event.target !== event.currentTarget) {
      return false;
    }

    const rect =
      event.currentTarget.getBoundingClientRect();

    return (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    );
  }

  function handlePointerDown(
    event: PointerEvent<HTMLDialogElement>,
  ) {
    backdropPointerDown.current =
      event.isPrimary &&
      event.button === 0 &&
      isBackdrop(event);
  }

  function handleBackdropClick(
    event: MouseEvent<HTMLDialogElement>,
  ) {
    const startedOnBackdrop =
      backdropPointerDown.current;

    backdropPointerDown.current = false;

    if (
      closeOnBackdrop &&
      startedOnBackdrop &&
      isBackdrop(event)
    ) {
      requestClose();
    }
  }

  function handleNativeClose() {
    const dialog = dialogRef.current;

    if (open && dialog && !dialog.open) {
      onClose();
    }
  }

  const modalClassName = [
    styles.dialog,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <dialog
      ref={dialogRef}
      className={modalClassName}
      data-size={size}
      data-ui-modal="true"
      aria-labelledby={titleId}
      aria-describedby={
        description ? descriptionId : undefined
      }
      onCancel={handleCancel}
      onClose={handleNativeClose}
      onPointerDown={handlePointerDown}
      onPointerCancel={() => {
        backdropPointerDown.current = false;
      }}
      onClick={handleBackdropClick}
    >
      <div className={styles.header}>
        <div className={styles.headingGroup}>
          <h2
            id={titleId}
            className={styles.title}
          >
            {title}
          </h2>

          {description && (
            <p
              id={descriptionId}
              className={styles.description}
            >
              {description}
            </p>
          )}
        </div>

        <Button
          variant="ghost"
          iconOnly
          aria-label="Закрыть окно"
          title="Закрыть окно"
          disabled={closeDisabled}
          onClick={requestClose}
        >
          <X />
        </Button>
      </div>

      <div className={styles.content}>
        {children}
      </div>

      {footer != null && (
        <div className={styles.footer}>
          {footer}
        </div>
      )}
    </dialog>
  );
}
