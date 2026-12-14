
"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type MouseEvent,
} from "react";

import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

import Sidebar from "@/components/layout/Sidebar";

import styles from "./MobileNavigation.module.css";

export default function MobileNavigation() {
  const pathname = usePathname();

  const dialogId = useId();
  const titleId = `${dialogId}-title`;

  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const [isOpen, setIsOpen] = useState(false);

  function openMenu() {
    const dialog = dialogRef.current;

    if (!dialog || dialog.open) {
      return;
    }

    triggerRef.current?.focus();

    dialog.showModal();
    setIsOpen(true);
  }

  const closeMenu = useCallback(() => {
    const dialog = dialogRef.current;

    if (dialog?.open) {
      dialog.close();
    }
  }, []);

  function handleClose() {
    setIsOpen(dialogRef.current?.open ?? false);
  }

  function handleBackdropClick(
    event: MouseEvent<HTMLDialogElement>,
  ) {
    if (event.target !== event.currentTarget) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();

    const isOutside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;

    if (isOutside) {
      closeMenu();
    }
  }

  // Закрытие при изменении текущего маршрута
  useEffect(() => {
    closeMenu();
  }, [pathname, closeMenu]);

  // Закрытие при переходе на десктопную ширину
  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(min-width: 768px)",
    );

    function handleResize() {
      if (mediaQuery.matches) {
        closeMenu();
      }
    }

    mediaQuery.addEventListener("change", handleResize);

    handleResize();

    return () => {
      mediaQuery.removeEventListener(
        "change",
        handleResize,
      );
    };
  }, [closeMenu]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={styles.menuButton}
        aria-label="Открыть меню"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls={dialogId}
        onClick={openMenu}
      >
        <Menu
          size={24}
          strokeWidth={1.8}
          aria-hidden="true"
        />
      </button>

      <dialog
        ref={dialogRef}
        id={dialogId}
        className={styles.dialog}
        aria-labelledby={titleId}
        onClick={handleBackdropClick}
        onClose={handleClose}
      >
        <div className={styles.dialogHeader}>
          <span
            id={titleId}
            className={styles.dialogTitle}
          >
            Навигация
          </span>

          <button
            type="button"
            className={styles.closeButton}
            aria-label="Закрыть меню"
            onClick={closeMenu}
          >
            <X
              size={22}
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </button>
        </div>

        <Sidebar onNavigate={closeMenu} />
      </dialog>
    </>
  );
}
