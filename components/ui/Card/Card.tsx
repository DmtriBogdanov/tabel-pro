
import type {
  ComponentPropsWithRef,
  ReactNode,
} from "react";

import styles from "./Card.module.css";

export type CardPadding = "sm" | "md" | "lg";

export interface CardProps
  extends ComponentPropsWithRef<"div"> {
  padding?: CardPadding;
}

export interface CardHeaderProps
  extends Omit<
    ComponentPropsWithRef<"div">,
    "children"
  > {
  heading: string;
  description?: string;
  headingLevel?: 2 | 3 | 4;
  actions?: ReactNode;
}

export type CardContentProps =
  ComponentPropsWithRef<"div">;

export type CardFooterProps =
  ComponentPropsWithRef<"div">;

function joinClassNames(
  ...classNames: (string | undefined)[]
) {
  return classNames.filter(Boolean).join(" ");
}

export default function Card({
                               padding = "md",
                               className,
                               children,
                               ...props
                             }: CardProps) {
  return (
    <div
      {...props}
      className={joinClassNames(
        styles.card,
        className,
      )}
      data-padding={padding}
    >
      {children}
    </div>
  );
}

export function CardHeader({
                             heading,
                             description,
                             headingLevel = 2,
                             actions,
                             className,
                             ...props
                           }: CardHeaderProps) {
  const Heading =
    headingLevel === 3
      ? "h3"
      : headingLevel === 4
        ? "h4"
        : "h2";

  return (
    <div
      {...props}
      className={joinClassNames(
        styles.header,
        className,
      )}
    >
      <div className={styles.headingGroup}>
        <Heading className={styles.title}>
          {heading}
        </Heading>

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
    </div>
  );
}

export function CardContent({
                              className,
                              children,
                              ...props
                            }: CardContentProps) {
  return (
    <div
      {...props}
      className={joinClassNames(
        styles.content,
        className,
      )}
    >
      {children}
    </div>
  );
}

export function CardFooter({
                             className,
                             children,
                             ...props
                           }: CardFooterProps) {
  return (
    <div
      {...props}
      className={joinClassNames(
        styles.footer,
        className,
      )}
    >
      {children}
    </div>
  );
}
