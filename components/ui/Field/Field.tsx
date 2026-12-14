
import { useId, type ReactNode } from "react";

import styles from "./Field.module.css";

export interface FieldOptions {
  label: string;
  hint?: string;
  error?: string;
  wrapperClassName?: string;
}

interface FieldProps extends FieldOptions {
  id: string;
  required?: boolean;
  children: ReactNode;
}

export function useFieldIds(
  id?: string,
  hint?: string,
  error?: string,
  ariaDescribedBy?: string,
) {
  const generatedId = useId();

  const fieldId = id ?? generatedId;

  const describedBy = [
    ariaDescribedBy,
    hint ? `${fieldId}-hint` : undefined,
    error ? `${fieldId}-error` : undefined,
  ]
    .filter(Boolean)
    .join(" ");

  return {
    fieldId,
    describedBy: describedBy || undefined,
  };
}

export default function Field({
                                id,
                                label,
                                hint,
                                error,
                                required = false,
                                wrapperClassName,
                                children,
                              }: FieldProps) {
  const fieldClassName = [
    styles.field,
    wrapperClassName,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={fieldClassName}>
      <label
        htmlFor={id}
        className={styles.label}
      >
        {label}

        {required && (
          <span
            className={styles.required}
            aria-hidden="true"
          >
            *
          </span>
        )}
      </label>

      {children}

      {hint && (
        <p
          id={`${id}-hint`}
          className={styles.hint}
        >
          {hint}
        </p>
      )}

      {error && (
        <p
          id={`${id}-error`}
          className={styles.error}
        >
          {error}
        </p>
      )}
    </div>
  );
}
