
import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import Button from "@/components/ui/Button";

import styles from "./Pagination.module.css";

export interface PaginationProps {
  page: number;
  pageSize: number;
  totalItems: number;

  onPageChange: (page: number) => void;

  className?: string;
  ariaLabel?: string;
}

type PaginationItem = number | string;

function getPaginationItems(
  currentPage: number,
  totalPages: number,
): PaginationItem[] {
  if (totalPages <= 7) {
    return Array.from(
      { length: totalPages },
      (_, index) => index + 1,
    );
  }

  const visiblePages = [
    1,
    currentPage - 1,
    currentPage,
    currentPage + 1,
    totalPages,
  ].filter(
    (page) => page >= 1 && page <= totalPages,
  );

  const uniquePages = [...new Set(visiblePages)]
    .sort((a, b) => a - b);

  const items: PaginationItem[] = [];

  uniquePages.forEach((page, index) => {
    const previousPage = uniquePages[index - 1];

    if (previousPage !== undefined) {
      const difference = page - previousPage;

      if (difference === 2) {
        items.push(previousPage + 1);
      }

      if (difference > 2) {
        items.push(`gap-${previousPage}`);
      }
    }

    items.push(page);
  });

  return items;
}

export default function Pagination({
                                     page,
                                     pageSize,
                                     totalItems,
                                     onPageChange,
                                     className,
                                     ariaLabel = "Постраничная навигация",
                                   }: PaginationProps) {
  const totalPages = Math.ceil(
    totalItems / pageSize,
  );

  const currentPage = Math.min(
    Math.max(page, 1),
    Math.max(totalPages, 1),
  );

  const firstItem =
    totalItems === 0
      ? 0
      : (currentPage - 1) * pageSize + 1;

  const lastItem = Math.min(
    currentPage * pageSize,
    totalItems,
  );

  const items = getPaginationItems(
    currentPage,
    totalPages,
  );

  const paginationClassName = [
    styles.pagination,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  function changePage(nextPage: number) {
    if (
      nextPage < 1 ||
      nextPage > totalPages ||
      nextPage === currentPage
    ) {
      return;
    }

    onPageChange(nextPage);
  }

  return (
    <nav
      className={paginationClassName}
      aria-label={ariaLabel}
    >
      <p
        className={styles.summary}
        aria-live="polite"
        aria-atomic="true"
      >
        {totalItems === 0
          ? "Нет записей"
          : `Показано ${firstItem}–${lastItem} из ${totalItems}`}
      </p>

      <div className={styles.controls}>
        <Button
          variant="outline"
          size="sm"
          iconOnly
          aria-label="Предыдущая страница"
          title="Предыдущая страница"
          disabled={currentPage <= 1}
          onClick={() =>
            changePage(currentPage - 1)
          }
        >
          <ChevronLeft />
        </Button>

        {items.map((item) => {
          if (typeof item === "string") {
            return (
              <span
                key={item}
                className={styles.ellipsis}
                aria-hidden="true"
              >
                …
              </span>
            );
          }

          const isActive = item === currentPage;

          return (
            <Button
              key={item}
              variant={
                isActive ? "primary" : "outline"
              }
              size="sm"
              className={styles.pageButton}
              aria-label={`Страница ${item}`}
              aria-current={
                isActive ? "page" : undefined
              }
              onClick={() => changePage(item)}
            >
              {item}
            </Button>
          );
        })}

        <Button
          variant="outline"
          size="sm"
          iconOnly
          aria-label="Следующая страница"
          title="Следующая страница"
          disabled={currentPage >= totalPages}
          onClick={() =>
            changePage(currentPage + 1)
          }
        >
          <ChevronRight />
        </Button>
      </div>
    </nav>
  );
}
