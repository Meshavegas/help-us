"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

/**
 * Generic column definition for the DataTable component.
 */
export interface DataTableColumn<TData> {
  /** Column header label / element */
  header: React.ReactNode
  /**
   * Key of the row object to display OR a function that returns the value
   * for this cell. Ignored if `cell` is provided.
   */
  accessor?: keyof TData | ((row: TData) => React.ReactNode)
  /**
   * Custom render function for the cell. When provided, it takes precedence
   * over `accessor`.
   */
  cell?: (row: TData) => React.ReactNode
  /** Optional extra classes for both the <th> and <td>. */
  className?: string
}

export interface DataTableProps<TData> {
  /** Array of column definitions */
  columns: Array<DataTableColumn<TData>>
  /** Dataset to display */
  data: TData[]
  /**
   * Optional function to extract a unique row id. Defaults to the row index
   * if not supplied.
   */
  getRowId?: (row: TData, index: number) => string | number
  /**
   * Optional renderer for an extra right-most column containing per-row
   * actions (e.g. dropdown menu with edit / delete).
   */
  renderRowActions?: (row: TData) => React.ReactNode
  /** Tailwind / custom classes for the surrounding container */
  className?: string
  /**
   * Maximum height for the scroll area. Defaults to 400px. Accepts any valid
   * CSS length.
   */
  maxHeight?: string | number
  /** Message to show when the `data` array is empty. */
  emptyMessage?: React.ReactNode
}

/**
 * Reusable, head-fixed & body-scrollable data table component built on top of
 * shadcn/ui primitives.
 */
export function DataTable<TData>({
  columns,
  data,
  getRowId = (_, i) => i,
  renderRowActions,
  className,
  maxHeight = 400,
  emptyMessage = "No data to display",
}: DataTableProps<TData>) {
  const totalCols = columns.length + (renderRowActions ? 1 : 0)

  return (
    <div className={cn("rounded-md border", className)}>
      <div
        style={{ maxHeight, overflowY: "auto", overflowX: "auto" }}
        className="w-full"
      >
        <Table>
          <TableHeader>
            <TableRow>
              {columns.map((col, idx) => (
                <TableHead key={idx} className={cn("sticky top-0 z-10 bg-background", col.className)}>
                  {col.header}
                </TableHead>
              ))}
              {renderRowActions && (
                <TableHead className="sticky top-0 z-10 bg-background w-[70px]" />
              )}
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.length === 0 && (
              <TableRow>
                <TableCell colSpan={totalCols} className="h-24 text-center">
                  {emptyMessage}
                </TableCell>
              </TableRow>
            )}
            {data.map((row, rowIndex) => (
              <TableRow key={String(getRowId(row, rowIndex))}>
                {columns.map((col, colIndex) => (
                  <TableCell key={colIndex} className={col.className}>
                    {col.cell
                      ? col.cell(row)
                      : typeof col.accessor === "function"
                      ? col.accessor(row)
                      : (row as any)[col.accessor as keyof TData]}
                  </TableCell>
                ))}
                {renderRowActions && (
                  <TableCell>{renderRowActions(row)}</TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
} 