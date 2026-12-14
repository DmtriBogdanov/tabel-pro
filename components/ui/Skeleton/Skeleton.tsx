
import type {
  CSSProperties,
  ReactNode,
} from "react";

import Card, {
  CardContent,
} from "@/components/ui/Card";

import styles from "./Skeleton.module.css";

export type SkeletonVariant =
  | "text"
  | "rect"
  | "circle";

export interface SkeletonProps {
  variant?: SkeletonVariant;
  width?: CSSProperties["width"];
  height?: CSSProperties["height"];
  className?: string;
}

interface LoadingBlockProps {
  label: string;
  children: ReactNode;
  className?: string;
}

export interface SkeletonTextProps {
  lines?: number;
  label?: string;
  className?: string;
}

export interface SkeletonCardProps {
  label?: string;
  className?: string;
}

export interface SkeletonTableProps {
  rows?: number;
  columns?: number;
  minWidth?: CSSProperties["minWidth"];
  label?: string;
  className?: string;
}

/* Базовая заглушка */

export default function Skeleton({
                                   variant = "rect",
                                   width,
                                   height,
                                   className,
                                 }: SkeletonProps) {
  const skeletonClassName = [
    styles.skeleton,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span
      className={skeletonClassName}
      data-variant={variant}
      style={{ width, height }}
      aria-hidden="true"
    />
  );
}

/* Общая оболочка состояния загрузки */

function LoadingBlock({
                        label,
                        children,
                        className,
                      }: LoadingBlockProps) {
  const blockClassName = [
    styles.loadingBlock,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={blockClassName}>
      <span
        className={styles.srOnly}
        role="status"
      >
        {label}
      </span>

      <div
        className={styles.visual}
        aria-hidden="true"
      >
        {children}
      </div>
    </div>
  );
}

/* Загрузка текстового блока */

export function SkeletonText({
                               lines = 3,
                               label = "Загрузка текста",
                               className,
                             }: SkeletonTextProps) {
  return (
    <LoadingBlock
      label={label}
      className={className}
    >
      <div className={styles.textGroup}>
        {Array.from(
          { length: lines },
          (_, index) => (
            <Skeleton
              key={index}
              variant="text"
              width={
                lines > 1 && index === lines - 1
                  ? "65%"
                  : "100%"
              }
            />
          ),
        )}
      </div>
    </LoadingBlock>
  );
}

/* Загрузка карточки статистики */

export function SkeletonCard({
                               label = "Загрузка статистики",
                               className,
                             }: SkeletonCardProps) {
  return (
    <LoadingBlock
      label={label}
      className={className}
    >
      <Card padding="sm">
        <CardContent>
          <div className={styles.cardContent}>
            <div className={styles.cardHeader}>
              <Skeleton
                variant="text"
                width="55%"
              />

              <Skeleton
                width={36}
                height={36}
              />
            </div>

            <Skeleton
              width={96}
              height={30}
            />

            <Skeleton
              variant="text"
              width="75%"
              height={10}
            />
          </div>
        </CardContent>
      </Card>
    </LoadingBlock>
  );
}

/* Загрузка таблицы */

export function SkeletonTable({
                                rows = 5,
                                columns = 4,
                                minWidth = 640,
                                label = "Загрузка таблицы",
                                className,
                              }: SkeletonTableProps) {
  const gridStyle: CSSProperties = {
    gridTemplateColumns:
      `repeat(${columns}, minmax(0, 1fr))`,
  };

  return (
    <LoadingBlock
      label={label}
      className={className}
    >
      <div className={styles.tableViewport}>
        <div
          className={styles.table}
          style={{ minWidth }}
        >
          <div
            className={styles.tableHeader}
            style={gridStyle}
          >
            {Array.from(
              { length: columns },
              (_, index) => (
                <Skeleton
                  key={index}
                  variant="text"
                  width="65%"
                  height={10}
                />
              ),
            )}
          </div>

          {Array.from(
            { length: rows },
            (_, rowIndex) => (
              <div
                key={rowIndex}
                className={styles.tableRow}
                style={gridStyle}
              >
                {Array.from(
                  { length: columns },
                  (_, columnIndex) => (
                    <Skeleton
                      key={columnIndex}
                      variant="text"
                      width={
                        columnIndex === 0
                          ? "85%"
                          : "70%"
                      }
                    />
                  ),
                )}
              </div>
            ),
          )}
        </div>
      </div>
    </LoadingBlock>
  );
}
