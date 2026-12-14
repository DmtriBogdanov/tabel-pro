
"use client";

import { usePathname } from "next/navigation";
import {
  ChevronRight,
  LayoutGrid,
} from "lucide-react";

import {
  getActiveNavigationItem,
} from "@/constants/navigation";
import MobileNavigation from "@/components/layout/MobileNavigation";
import styles from "./Header.module.css";

export default function Header() {
  const pathname = usePathname();

  const activeItem = getActiveNavigationItem(pathname);

  const pageTitle =
    activeItem?.label ??
    (pathname === "/ui-kit" ? "UI Kit" : "Страница");

  return (
    <div className={styles.header}>
      <div className={styles.left}>
        <MobileNavigation />

        <nav
          className={styles.breadcrumbs}
          aria-label="Хлебные крошки"
        >
          <ol className={styles.breadcrumbList}>
            <li className={styles.breadcrumbRoot}>
              <LayoutGrid
                size={18}
                strokeWidth={1.8}
                aria-hidden="true"
              />

              <span>Рабочее пространство</span>
            </li>

            <li className={styles.breadcrumbItem}>
              <ChevronRight
                size={16}
                strokeWidth={1.8}
                className={styles.breadcrumbSeparator}
                aria-hidden="true"
              />

              <span
                className={styles.breadcrumbCurrent}
                aria-current={
                  activeItem?.href === pathname ||
                  pathname === "/ui-kit"
                    ? "page"
                    : "location"
                }
              >
                {pageTitle}
              </span>
            </li>
          </ol>
        </nav>
      </div>

      <div className={styles.right}>
        <div
          className={styles.separator}
          aria-hidden="true"
        />

        <div className={styles.profile}>
          <div
            className={styles.profileAvatar}
            aria-hidden="true"
          >
            АД
          </div>

          <div className={styles.profileContent}>
            <span className={styles.profileName}>
              Администратор
            </span>

            <span className={styles.profileRole}>
              Локальный режим
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
