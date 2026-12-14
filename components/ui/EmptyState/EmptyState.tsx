
import type { ReactNode } from "react";

import { Inbox } from "lucide-react";

import styles from "./EmptyState.module.css";

export type EmptyStateSize = "sm" | "md" | "lg";

export interface EmptyStateProps {
  title: string;
  description?: string;

  icon?: ReactNode;
  action?: ReactNode;

  size?: EmptyStateSize;
  headingLevel?: 2 | 3 | 4;

  className?: string;
}

export default function EmptyState({
                                     title,
                                     description,
                                     icon = <Inbox />,
                                     action,
                                     size = "md",
                                     headingLevel = 2,
                                     className,
                                   }: EmptyStateProps) {
  const emptyStateClassName = [
    styles.emptyState,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const Heading =
    headingLevel === 3
      ? "h3"
      : headingLevel === 4
        ? "h4"
        : "h2";

  return (
    <div
      className={emptyStateClassName}
      data-size={size}
    >
      {icon != null && (
        <div
          className={styles.icon}
          aria-hidden="true"
        >
          {icon}
        </div>
      )}

      <div className={styles.content}>
        <Heading className={styles.title}>
          {title}
        </Heading>

        {description && (
          <p className={styles.description}>
            {description}
          </p>
        )}
      </div>

      {action != null && (
        <div className={styles.action}>
          {action}
        </div>
      )}
    </div>
  );
}
