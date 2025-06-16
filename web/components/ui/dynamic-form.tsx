"use client"

import * as React from "react"
import { useForm, FieldValues, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"
import { useToast } from "@/hooks/use-toast"
import * as z from "zod"

export type FieldType =
  | "text"
  | "email"
  | "password"
  | "number"
  | "select"
  | "textarea"

export interface FormField {
  name: string
  label: React.ReactNode
  type: FieldType
  placeholder?: string
  options?: Array<{ value: string; label: string }> // for select
  className?: string
  conditional?: (values: any) => boolean // show/hide
}

export interface DynamicFormProps<TSchema extends z.ZodTypeAny> {
  schema: TSchema
  fields: FormField[]
  /** endpoint to POST/PUT */
  endpoint: string
  /** HTTP method, defaults to POST */
  method?: "POST" | "PUT" | "PATCH"
  /** transform values before sending */
  transform?: (values: z.infer<TSchema>) => any
  /** called on success with response */
  onSuccess?: (data: any) => void
  /** optional initial values */
  defaultValues?: Partial<z.infer<TSchema>>
  /** optional submit button text */
  submitLabel?: string
  className?: string
}

export function DynamicForm<TSchema extends z.ZodTypeAny>({
  schema,
  fields,
  endpoint,
  method = "POST",
  transform,
  onSuccess,
  defaultValues,
  submitLabel = "Submit",
  className,
}: DynamicFormProps<TSchema>) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
    reset,
    control,
  } = useForm<z.infer<TSchema>>({
    resolver: zodResolver(schema),
    defaultValues: defaultValues as any,
  })

  const values = watch()
  const { toast } = useToast()

  const onSubmit = async (vals: z.infer<TSchema>) => {
    try {
      const payload = transform ? transform(vals) : vals
      const token = typeof window !== "undefined" ? localStorage.getItem("token") : null
      const res = await fetch(endpoint, {
        method,
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(payload),
      })
      if (!res.ok) {
        const text = await res.text()
        throw new Error(text || res.statusText)
      }
      const data = await res.json()

      toast({ title: "Success", description: "Saved" })
      onSuccess?.(data)
      reset()
    } catch (err: any) {
      toast({ title: "Error", description: err.message || "Failed", variant: "destructive" })
    }
  }

  const renderField = (field: FormField) => {
    const hidden = field.conditional && !field.conditional(values)
    if (hidden) return null

    const common = {
      className: cn("w-full", field.className),
      placeholder: field.placeholder || String(field.label),
      ...register(field.name as any),
    }

    switch (field.type) {
      case "select":
        return (
          <Controller
            key={field.name}
            name={field.name as any}
            control={control}
            render={({ field: ctrl }) => (
              <div className="space-y-1">
                <label className="text-sm font-medium">{field.label}</label>
                <Select value={ctrl.value ?? ""} onValueChange={ctrl.onChange}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder={field.placeholder || field.label} />
                  </SelectTrigger>
                  <SelectContent>
                    {field.options?.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors[field.name as keyof FieldValues] && (
                  <p className="text-xs text-red-600 mt-1">Invalid</p>
                )}
              </div>
            )}
          />
        )
      default:
        return (
          <div key={field.name} className="space-y-1">
            <label className="text-sm font-medium" htmlFor={field.name}>
              {field.label}
            </label>
            <Input type={field.type} id={field.name} {...common} />
            {errors[field.name as keyof FieldValues] && (
              <p className="text-xs text-red-600 mt-1">Invalid</p>
            )}
          </div>
        )
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={cn("space-y-4", className)}>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {fields.map(renderField)}
      </div>
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Saving..." : submitLabel}
      </Button>
    </form>
  )
} 