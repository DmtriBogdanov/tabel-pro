
import type {
  ComponentPropsWithRef,
} from "react";

import { ChevronDown } from "lucide-react";

import Field, {
  useFieldIds,
  type FieldOptions,
} from "@/components/ui/Field";

import styles from "../Field/Field.module.css";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps
  extends Omit<
    ComponentPropsWithRef<"select">,
    | "children"
    | "multiple"
    | "size"
    | "value"
    | "defaultValue"
  >,
    FieldOptions {
  options: readonly SelectOption[];
  placeholder?: string;
  value?: string;
  defaultValue?: string;
}

export default function Select({
                                 id,
                                 label,
                                 hint,
                                 error,
                                 required = false,
                                 options,
                                 placeholder,
                                 value,
                                 defaultValue,
                                 className,
                                 wrapperClassName,
                                 "aria-describedby": ariaDescribedBy,
                                 "aria-invalid": ariaInvalid,
                                 ...props
                               }: SelectProps) {
  const { fieldId, describedBy } = useFieldIds(
    id,
    hint,
    error,
    ariaDescribedBy,
  );

  const selectClassName = [
    styles.control,
    styles.select,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const initialValue =
    value === undefined
      ? defaultValue ?? (placeholder ? "" : undefined)
      : undefined;

  return (
    <Field
      id={fieldId}
      label={label}
      hint={hint}
      error={error}
      required={required}
      wrapperClassName={wrapperClassName}
    >
      <div className={styles.selectWrapper}>
        <select
          {...props}
          id={fieldId}
          className={selectClassName}
          required={required}
          value={value}
          defaultValue={initialValue}
          aria-invalid={error ? true : ariaInvalid}
          aria-describedby={describedBy}
        >
          {placeholder && (
            <option
              value=""
              disabled={required}
            >
              {placeholder}
            </option>
          )}

          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              disabled={option.disabled}
            >
              {option.label}
            </option>
          ))}
        </select>

        <ChevronDown
          className={styles.selectIcon}
          size={18}
          strokeWidth={1.8}
          aria-hidden="true"
        />
      </div>
    </Field>
  );
}
