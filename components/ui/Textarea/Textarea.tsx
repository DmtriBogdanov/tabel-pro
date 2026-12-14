
import type {
  ComponentPropsWithRef,
} from "react";

import Field, {
  useFieldIds,
  type FieldOptions,
} from "@/components/ui/Field";

import styles from "../Field/Field.module.css";

export interface TextareaProps
  extends Omit<
    ComponentPropsWithRef<"textarea">,
    "children"
  >,
    FieldOptions {}

export default function Textarea({
                                   id,
                                   label,
                                   hint,
                                   error,
                                   required = false,
                                   rows = 4,
                                   className,
                                   wrapperClassName,
                                   "aria-describedby": ariaDescribedBy,
                                   "aria-invalid": ariaInvalid,
                                   ...props
                                 }: TextareaProps) {
  const { fieldId, describedBy } = useFieldIds(
    id,
    hint,
    error,
    ariaDescribedBy,
  );

  const textareaClassName = [
    styles.control,
    styles.textarea,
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
      <textarea
        {...props}
        id={fieldId}
        className={textareaClassName}
        rows={rows}
        required={required}
        aria-invalid={error ? true : ariaInvalid}
        aria-describedby={describedBy}
      />
    </Field>
  );
}
