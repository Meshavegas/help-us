"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useAuthedFetcher } from "@/hooks/use-authed-fetcher"
import { useToast } from "@/hooks/use-toast"

const baseSchema = z.object({
  username: z.string().min(3),
  email: z.string().email(),
  password: z.string().min(6),
  phone_number: z.string().optional(),
  role: z.enum(["famille", "enseignant", "administrator"]),
})

export type CreateUserFormValues = z.infer<typeof baseSchema> & {
  // extra optional fields
  family_name?: string
  specialization?: string
  qualifications?: string
}

export function UserCreateForm({ onCreated }: { onCreated: () => void }) {
  const { toast } = useToast()
  const fetcher = useAuthedFetcher()

  const form = useForm<CreateUserFormValues>({
    resolver: zodResolver(baseSchema),
    defaultValues: {
      role: "famille",
    } as any,
  })

  const role = form.watch("role")
  const [submitting, setSubmitting] = useState(false)

  const onSubmit = async (values: CreateUserFormValues) => {
    try {
      setSubmitting(true)
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080"
      let endpoint = ""
      let payload: any = {}

      switch (values.role) {
        case "famille":
          endpoint = `${apiUrl}/api/v1/familles`
          payload = {
            username: values.username,
            email: values.email,
            password: values.password,
            phone_number: values.phone_number,
            family_name: values.family_name,
          }
          break
        case "enseignant":
          endpoint = `${apiUrl}/api/v1/enseignants`
          payload = {
            username: values.username,
            email: values.email,
            password: values.password,
            phone_number: values.phone_number,
            specialization: values.specialization,
            qualifications: values.qualifications,
          }
          break
        case "administrator":
          endpoint = `${apiUrl}/api/v1/users`
          payload = {
            username: values.username,
            email: values.email,
            password: values.password,
            phone_number: values.phone_number,
            role: "administrator",
          }
          break
      }

      const token = typeof window !== "undefined" ? localStorage.getItem("token") : null
      const res = await fetch(endpoint, {
        method: "POST",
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

      toast({ title: "Success", description: "User created" })
      onCreated()
      form.reset()
    } catch (e: any) {
      toast({ title: "Error", description: e.message || "Failed" , variant:"destructive"})
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <Input placeholder="Username" {...form.register("username")}/>
        <Input placeholder="Email" type="email" {...form.register("email")}/>
        <Input placeholder="Password" type="password" {...form.register("password")}/>
        <Input placeholder="Phone" {...form.register("phone_number")}/>
      </div>
      <div>
        <Select value={role} onValueChange={(v)=>form.setValue("role", v as any)}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select role"/>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="famille">Family</SelectItem>
            <SelectItem value="enseignant">Teacher</SelectItem>
            <SelectItem value="administrator">Administrator</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {role === "famille" && (
        <Input placeholder="Family name" {...form.register("family_name")}/>
      )}
      {role === "enseignant" && (
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <Input placeholder="Specialization" {...form.register("specialization")}/>
          <Input placeholder="Qualifications" {...form.register("qualifications")}/>
        </div>
      )}

      <Button type="submit" disabled={submitting}>
        {submitting ? "Saving..." : "Create"}
      </Button>
    </form>
  )
} 