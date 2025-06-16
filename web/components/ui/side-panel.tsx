"use client"

import * as React from "react"
import useSWR from "swr"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"
import { useAuthedFetcher } from "@/hooks/use-authed-fetcher"

/**
 * Flexible side panel that can be used to view, create or edit data.
 * You can:
 *   • Provide `data` directly OR an `endpoint` (with optional `fetcher`).
 *   • Control the panel externally (via `open` / `onOpenChange`) or supply a trigger element.
 *   • Nest side panels (each instance is an independent Sheet).
 */
export interface SidePanelProps<TData> {
  /** Panel title displayed in the header. */
  title: React.ReactNode
  /** Optional description displayed under the title. */
  description?: React.ReactNode
  /** Provide an element that will act as the SheetTrigger when clicked. */
  trigger?: React.ReactElement
  /** Controlled open state. */
  open?: boolean
  /** Change handler if using controlled state. */
  onOpenChange?: (open: boolean) => void
  /** Data endpoint. If defined, data will be fetched via SWR. */
  endpoint?: string | null
  /** Custom fetcher; defaults to the authed fetcher. */
  fetcher?: (url: string) => Promise<TData>
  /** Refresh interval for SWR polling. */
  refreshInterval?: number
  /** Data passed directly (skips fetch). */
  data?: TData | null
  /** Optional field schema for default rendering when `render` is omitted. */
  fields?: Array<{
    label: React.ReactNode
    accessor: keyof TData | ((row: TData) => React.ReactNode)
  }>
  /** Optional custom render override. If provided, `fields` is ignored. */
  render?: (ctx: {
    data: TData | null | undefined
    isLoading: boolean
    error: any
    mutate: () => void
    close: () => void
  }) => React.ReactNode
  /** Width variant of the sheet (sm, md, full, or custom class). */
  widthClassName?: string
  /** Additional classes for SheetContent. */
  className?: string
  /** Side from which the panel will appear. */
  side?: "right" | "left"
}

export function SidePanel<TData>({
  title,
  description,
  trigger,
  open: controlledOpen,
  onOpenChange,
  endpoint,
  fetcher,
  refreshInterval = 0,
  data,
  render,
  fields,
  widthClassName,
  className,
  side = "right",
}: SidePanelProps<TData>) {
  const authedFetcher = useAuthedFetcher()

  const isControlled = controlledOpen !== undefined && onOpenChange !== undefined
  const [internalOpen, setInternalOpen] = React.useState(false)

  const open = isControlled ? controlledOpen : internalOpen
  const setOpen = isControlled ? onOpenChange! : setInternalOpen

  const swrFetcher = fetcher ?? authedFetcher

  const { data: fetchedData, error, isLoading, mutate } = useSWR<TData>(
    endpoint ? endpoint : null,
    endpoint ? swrFetcher : null,
    { refreshInterval }
  )

  const finalData = endpoint ? fetchedData : data

  const content = render
    ? render({
        data: finalData,
        isLoading: isLoading && !finalData,
        error,
        mutate: () => mutate(),
        close: () => setOpen(false),
      })
    : (
        <DefaultFieldsRenderer data={finalData} fields={fields} />
      )

  // Skeleton fallback if no render provided? but render required.

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      {trigger && <SheetTrigger asChild>{trigger}</SheetTrigger>}
      <SheetContent
        side={side}
        className={cn(widthClassName, className, "flex flex-col space-y-4")}
      >
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          {description && <SheetDescription>{description}</SheetDescription>}
        </SheetHeader>

        {/* Body */}
        <div className="flex-1 overflow-auto pr-2">
          {isLoading && !finalData ? (
            <Skeleton className="h-8 w-1/2 mb-4" />
          ) : (
            content
          )}
        </div>

        {/* Optional footer close button if uncontrolled and no other way to close */}
        {!isControlled && (
          <SheetClose asChild>
            <button className="mt-2 self-end text-sm text-muted-foreground hover:underline">
              Close
            </button>
          </SheetClose>
        )}
      </SheetContent>
    </Sheet>
  )
}

// Default renderer component
function DefaultFieldsRenderer<TData>({
  data,
  fields,
}: {
  data: TData | null | undefined
  fields?: Array<{ label: React.ReactNode; accessor: keyof TData | ((row: TData) => React.ReactNode) }>
}) {
  if (!fields || !data) return null
  return (
    <div className="space-y-2 text-sm">
      {fields.map((field, idx) => (
        <p key={idx} className="flex gap-1">
          <span className="font-semibold">{field.label}:</span>{" "}
          {typeof field.accessor === "function"
            ? field.accessor(data)
            : (data as any)[field.accessor] as any}
        </p>
      ))}
    </div>
  )
} 