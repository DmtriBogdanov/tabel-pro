
import type {
  ComponentPropsWithRef,
  CSSProperties,
  Key,
  ReactNode,
} from "react";

import styles from "./Table.module.css";

export type TableAlign =
  | "start"
  | "center"
  | "end";

export interface TableColumn<T> {
  id: string;
  header: string;
  cell: (row: T) => ReactNode;

  align?: TableAlign;
  width?: CSSProperties["width"];
  rowHeader?: boolean;
}

export interface TableProps<T>
  extends Omit<
    ComponentPropsWithRef<"table">,
    "children"
  > {
  columns: readonly TableColumn<T>[];
  rows: readonly T[];

  getRowKey: (row: T) => Key;

  caption: string;
  emptyMessage?: ReactNode;

  minWidth?: CSSProperties["minWidth"];

  striped?: boolean;
  hoverable?: boolean;

  wrapperClassName?: string;
}

export default function Table<T>({
                                   columns,
                                   rows,
                                   getRowKey,
                                   caption,
                                   emptyMessage = "Нет данных для отображения",
                                   minWidth = 640,
                                   striped = false,
                                   hoverable = true,
                                   className,
                                   wrapperClassName,
                                   style,
                                   ...props
                                 }: TableProps<T>) {
  const tableClassName = [
    styles.table,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const wrapperClasses = [
    styles.wrapper,
    wrapperClassName,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={wrapperClasses}
      role="region"
      aria-label={caption}
      tabIndex={0}
    >
      <table
        {...props}
        className={tableClassName}
        data-striped={striped}
        data-hoverable={hoverable}
        style={{
          minWidth,
          ...style,
        }}
      >
        <caption className={styles.caption}>
          {caption}
        </caption>

        <thead className={styles.head}>
          <tr>
            {columns.map((column) => (
              <th
                key={column.id}
                scope="col"
                className={styles.headerCell}
                data-align={column.align ?? "start"}
                style={{ width: column.width }}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className={styles.body}>
          {rows.length === 0 ? (
            <tr>
              <td
                colSpan={Math.max(columns.length, 1)}
                className={styles.emptyCell}
              >
                {emptyMessage}
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr
                key={getRowKey(row)}
                className={styles.row}
              >
                {columns.map((column) => {
                  const Cell = column.rowHeader
                    ? "th"
                    : "td";

                  return (
                    <Cell
                      key={column.id}
                      scope={
                        column.rowHeader
                          ? "row"
                          : undefined
                      }
                      className={styles.cell}
                      data-align={
                        column.align ?? "start"
                      }
                    >
                      {column.cell(row)}
                    </Cell>
                  );
                })}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
