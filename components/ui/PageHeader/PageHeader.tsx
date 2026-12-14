
import type {
  ComponentPropsWithRef,
  ReactNode,
} from "react";

import styles from "./PageHeader.module.css";

export interface PageHeaderProps
  extends Omit<
    ComponentPropsWithRef<"header">,
    "title" | "children"
  > {
  title: string;
  description?: string;
  status?: ReactNode;
  actions?: ReactNode;
}

export default function PageHeader({
                                     title,
                                     description,
                                     status,
                                     actions,
                                     className,
                                     ...props
                                   }: PageHeaderProps) {
  const headerClassName = [
    styles.header,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <header
      {...props}
      className={headerClassName}
    >
      <div className={styles.headingGroup}>
        <div className={styles.titleRow}>
          <h1 className={styles.title}>
            {title}
          </h1>

          {status != null && (
            <div className={styles.status}>
              {status}
            </div>
          )}
        </div>

        {description && (
          <p className={styles.description}>
            {description}
          </p>
        )}
      </div>

      {actions != null && (
        <div className={styles.actions}>
          {actions}
        </div>
      )}
    </header>
  );
}
