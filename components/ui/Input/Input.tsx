
import type {
  ComponentPropsWithRef,
  ReactNode,
} from "react";

import Field, {
  useFieldIds,
  type FieldOptions,
} from "@/components/ui/Field";

import styles from "../Field/Field.module.css";

export type InputType =
  | "text"
  | "email"
  | "password"
  | "search"
  | "tel"
  | "url"
  | "number"
  | "date"
  | "time"
  | "datetime-local"
  | "month"
  | "week";

export interface InputProps
  extends Omit<
    ComponentPropsWithRef<"input">,
    "type" | "children"
  >,
    FieldOptions {
  type?: InputType;
  leftIcon?: ReactNode;
}

export default function Input({
                                id,
                                label,
                                hint,
                                error,
                                required = false,
                                type = "text",
                                leftIcon,
                                className,
                                wrapperClassName,
                                "aria-describedby": ariaDescribedBy,
                                "aria-invalid": ariaInvalid,
                                ...props
                              }: InputProps) {
  const { fieldId, describedBy } = useFieldIds(
    id,
    hint,
    error,
    ariaDescribedBy,
  );

  const inputClassName = [
    styles.control,
    styles.input,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Field
      id={fieldId}
      label={label}
      hint={hint}
      error={error}
      required={required}
      wrapperClassName={wrapperClassName}
    >
      <div className={styles.inputWrapper}>
        {leftIcon && (
          <span
            className={styles.inputIcon}
            aria-hidden="true"
          >
            {leftIcon}
          </span>
        )}

        <input
          {...props}
          id={fieldId}
          type={type}
          className={inputClassName}
          required={required}
          data-has-icon={Boolean(leftIcon)}
          aria-invalid={error ? true : ariaInvalid}
          aria-describedby={describedBy}
        />
      </div>
    </Field>
  );
}
