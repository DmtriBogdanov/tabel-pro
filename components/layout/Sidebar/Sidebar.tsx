"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays } from "lucide-react";

import {
  navigationItems,
  isActiveRoute,
} from "@/constants/navigation";
import type { MouseEvent } from "react";
import styles from "./Sidebar.module.css";

interface SidebarProps {
  onNavigate?: () => void;
}

export default function Sidebar({
                                  onNavigate,
                                }: SidebarProps) {
  const pathname = usePathname();

  function handleLinkClick(
    event: MouseEvent<HTMLAnchorElement>,
  ) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    onNavigate?.();
  }



  return (
    <div className={styles.sidebar}>
      <Link
        href="/"
        className={styles.brand}
        onClick={handleLinkClick}
      >
        <span className={styles.brandIcon}>
          <CalendarDays size={24} aria-hidden="true" />
        </span>

        <span className={styles.brandContent}>
          <span className={styles.brandTitle}>
            Табель PRO
          </span>

          <span className={styles.brandDescription}>
            Учёт рабочего времени
          </span>
        </span>
      </Link>

      <nav
        className={styles.navigation}
        aria-label="Основная навигация"
      >
        <p className={styles.navigationTitle}>
          Управление
        </p>

        <ul className={styles.navigationList}>
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = isActiveRoute(pathname, item.href);

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={styles.navigationLink}
                  data-active={isActive}
                  onClick={handleLinkClick}
                  aria-current={
                    pathname === item.href
                      ? "page"
                      : isActive
                        ? "location"
                        : undefined
                  }
                >
                  <Icon
                    size={20}
                    strokeWidth={1.8}
                    className={styles.navigationIcon}
                    aria-hidden="true"
                  />

                  <span className={styles.navigationLabel}>
                    {item.label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className={styles.footer}>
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
