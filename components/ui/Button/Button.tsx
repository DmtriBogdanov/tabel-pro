
import type {
  ComponentPropsWithRef,
  ReactNode,
} from "react";

import { LoaderCircle } from "lucide-react";

import styles from "./Button.module.css";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "danger"
  | "ghost";

export type ButtonSize = "sm" | "md" | "lg";

interface BaseButtonProps
  extends ComponentPropsWithRef<"button"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
}

type ButtonContentProps =
  | {
  iconOnly: true;
  "aria-label": string;
  children: ReactNode;
  leftIcon?: never;
  rightIcon?: never;
}
  | {
  iconOnly?: false;
  children: ReactNode;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
};

export type ButtonProps =
  BaseButtonProps & ButtonContentProps;

export default function Button({
                                 variant = "primary",
                                 size = "md",
                                 type = "button",
                                 loading = false,
                                 disabled = false,
                                 fullWidth = false,
                                 iconOnly = false,
                                 leftIcon,
                                 rightIcon,
                                 children,
                                 className,
                                 "aria-busy": ariaBusy,
                                 ...props
                               }: ButtonProps) {
  const buttonClassName = [
    styles.button,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const spinner = (
    <LoaderCircle
      className={styles.spinner}
      strokeWidth={2}
      aria-hidden="true"
    />
  );

  return (
    <button
      {...props}
      type={type}
      className={buttonClassName}
      disabled={disabled || loading}
      aria-busy={loading || ariaBusy}
      data-variant={variant}
      data-size={size}
      data-loading={loading}
      data-full-width={fullWidth}
      data-icon-only={iconOnly}
    >
      {iconOnly ? (
        <span
          className={styles.icon}
          aria-hidden="true"
        >
          {loading ? spinner : children}
        </span>
      ) : (
        <>
          {(loading || leftIcon) && (
            <span
              className={styles.icon}
              aria-hidden="true"
            >
              {loading ? spinner : leftIcon}
            </span>
          )}

          <span className={styles.label}>
            {children}
          </span>

          {rightIcon && (
            <span
              className={styles.icon}
              aria-hidden="true"
            >
              {rightIcon}
            </span>
          )}
        </>
      )}
    </button>
  );
}
