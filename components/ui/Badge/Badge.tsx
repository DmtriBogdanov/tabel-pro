
import type {
  ComponentPropsWithRef,
} from "react";

import styles from "./Badge.module.css";

export type BadgeVariant =
  | "neutral"
  | "primary"
  | "success"
  | "warning"
  | "danger"
  | "info";

export type BadgeSize = "sm" | "md";

export interface BadgeProps
  extends ComponentPropsWithRef<"span"> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  dot?: boolean;
}

export default function Badge({
                                variant = "neutral",
                                size = "md",
                                dot = false,
                                className,
                                children,
                                ...props
                              }: BadgeProps) {
  const badgeClassName = [
    styles.badge,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span
      {...props}
      className={badgeClassName}
      data-variant={variant}
      data-size={size}
    >
      {dot && (
        <span
          className={styles.dot}
          aria-hidden="true"
        />
      )}

      <span className={styles.label}>
        {children}
      </span>
    </span>
  );
}
