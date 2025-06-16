"use client"

import * as React from "react"
import useSWR from "swr"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { MoreHorizontal } from "lucide-react"
import { DataTable, DataTableColumn } from "@/components/ui/data-table"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"

// Generic interface for an action that can be executed on a row.
export interface TableAction<TData> {
  /** Label that will be displayed in the dropdown list. */
  label: string
  /** Optional icon to render on the left side. */
  icon?: React.ReactNode
  /** Function executed when the action is clicked. */
  onClick: (row: TData) => void | Promise<void>
  /** When true, the menu item is styled as destructive (red). */
  destructive?: boolean
  /** Optional additional CSS classes for the <DropdownMenuItem>. */
  className?: string
}

export interface DataTableFetcherProps<TData> {
  /** HTTP endpoint or SWR key. */
  url: string | null
  /** Column definitions to pass to the underlying DataTable. */
  columns: DataTableColumn<TData>[]
  /** Array of row actions to show in the dropdown menu. */
  actions?: TableAction<TData>[]
  /** Refresh interval (in ms) for SWR polling. `0` disables polling. */
  refreshInterval?: number
  /** Optional SWR fetcher. Defaults to a simple `fetch().json()`. */
  fetcher?: (key: string) => Promise<TData[]>
  /** Maximum height for the scroll area in DataTable. */
  maxHeight?: string | number
  /** ClassName forwarded to DataTable wrapper. */
  className?: string
  /** Derive a stable ID for a row. */
  getRowId?: (row: TData, index: number) => string | number
  /** Optional post-processing of fetched rows (e.g., filtering, mapping). */
  processData?: (rows: TData[]) => TData[]
}

const defaultFetcher = (key: string) => fetch(key).then((res) => res.json())

export function DataTableFetcher<TData>({
  url,
  columns,
  actions,
  refreshInterval = 0,
  fetcher = defaultFetcher,
  maxHeight,
  className,
  getRowId,
  processData,
}: DataTableFetcherProps<TData>) {
  const {
    data: rows,
    error,
    isLoading,
  } = useSWR<TData[]>(url, url ? fetcher : null, {
    refreshInterval,
  })

  // Build the helper used by DataTable to render row actions dropdown.
  const renderRowActions =
    actions &&
    ((row: TData) => (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="h-8 w-8 p-0">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {actions.map((action, idx) => (
            <DropdownMenuItem
              key={idx}
              onClick={() => action.onClick(row)}
              className={cn(action.destructive && "text-red-600", action.className)}
            >
              {action.icon && <span className="mr-2">{action.icon}</span>}
              {action.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    ))

    const finalRows = React.useMemo(
        () => {
            if (!rows) {
                return []
            }
            if (processData) {
                return processData(rows) ?? []
            }
            return rows
        },
        [rows, processData]
      )

  if (isLoading) {
    // Simple skeleton placeholder that mimics table shape.
    return (
      <div className={cn("space-y-2", className)}>
        {Array.from({ length: 5 }).map((_, rowIdx) => (
          <div key={rowIdx} className="flex space-x-2">
            {Array.from({ length: columns.length + (actions ? 1 : 0) }).map((_, colIdx) => (
              <Skeleton key={colIdx} className="h-6 flex-1" />
            ))}
          </div>
        ))}
      </div>
    )
  }

  if (error) {
    return <div className="text-sm text-red-600">Failed to load data.</div>
  }



  return (
    <DataTable
      columns={columns}
      data={finalRows}
      renderRowActions={renderRowActions}
      maxHeight={maxHeight}
      className={className}
      getRowId={getRowId}
    />
  )
} 