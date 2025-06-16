"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { DataTable, DataTableColumn } from "@/components/ui/data-table"
import { Plus, Search } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { DataTableFetcher, TableAction } from "@/components/ui/data-table-fetcher"
import { useAuthedFetcher } from "@/hooks/use-authed-fetcher"
import { SidePanel } from "@/components/ui/side-panel"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import { DynamicForm, FieldType, FormField } from "@/components/ui/dynamic-form"
import * as z from "zod"
import useSWR, { mutate as swrMutate } from "swr"

interface User {
  id: number
  username: string
  email: string
  phone_number: string
  role: "famille" | "enseignant" | "administrator"
  is_active: boolean
  created_at: string
  updated_at: string
}

export function UserManagement() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filteredCount, setFilteredCount] = useState(0)
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null)
  const { toast: _toast } = useToast()

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080"

  const authedFetcher = useAuthedFetcher()

  const actions: TableAction<User>[] = [
    { label: "Edit User", onClick: (u) => console.log("Edit", u) },
    { label: "View Details", onClick: (u) => setSelectedUserId(u.id) },
    { label: "Reset Password", onClick: (u) => console.log("Reset", u) },
    { label: "Delete", onClick: (u) => console.log("Delete", u), destructive: true },
  ]

  const getRoleBadgeVariant = (role: string) => {
    switch (role) {
      case "administrator":
        return "destructive"
      case "enseignant":
        return "default"
      case "famille":
        return "secondary"
      default:
        return "outline"
    }
  }

  const columns: DataTableColumn<User>[] = [
    {
      header: "Username",
      accessor: "username",
      className: "font-medium",
    },
    {
      header: "Email",
      accessor: "email",
    },
    {
      header: "Phone",
      accessor: (u) => u.phone_number || "N/A",
    },
    {
      header: "Role",
      cell: (u) => <Badge variant={getRoleBadgeVariant(u.role)}>{u.role}</Badge>,
    },
    {
      header: "Status",
      cell: (u) => (
        <Badge variant={u.is_active ? "default" : "secondary"}>
          {u.is_active ? "Active" : "Inactive"}
        </Badge>
      ),
    },
    {
      header: "Created",
      accessor: (u) => new Date(u.created_at).toLocaleDateString(),
    },
  ]

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between h-full">
          <div>
            <CardTitle>Users</CardTitle>
            <CardDescription>Manage user accounts and permissions</CardDescription>
          </div>
          <SidePanel
            title="Create user"
            trigger={
              <Button>
                <Plus className="mr-2 h-4 w-4" /> Add User
              </Button>
            }
            side="right"
            render={({ close }) => {
              const schema = z.object({
                username: z.string().min(3),
                email: z.string().email(),
                password: z.string().min(6),
                phone_number: z.string().optional(),
                role: z.enum(["famille", "enseignant", "administrator"]),
                family_name: z.string().optional(),
                specialization: z.string().optional(),
                qualifications: z.string().optional(),
              })

              const fields: FormField[] = [
                { name: "username", label: "Username", type: "text" },
                { name: "email", label: "Email", type: "email" },
                { name: "password", label: "Password", type: "password" },
                { name: "phone_number", label: "Phone", type: "text" },
                {
                  name: "role",
                  label: "Role",
                  type: "select",
                  options: [
                    { value: "famille", label: "Family" },
                    { value: "enseignant", label: "Teacher" },
                    { value: "administrator", label: "Administrator" },
                  ],
                },
                {
                  name: "family_name",
                  label: "Family name",
                  type: "text",
                  conditional: (v) => v.role === "famille",
                },
                {
                  name: "specialization",
                  label: "Specialization",
                  type: "text",
                  conditional: (v) => v.role === "enseignant",
                },
                {
                  name: "qualifications",
                  label: "Qualifications",
                  type: "text",
                  conditional: (v) => v.role === "enseignant",
                },
              ]

              return (
                <DynamicForm
                  schema={schema}
                  fields={fields}
                  endpoint="__dynamic__" // replaced in transform
                  transform={(vals) => {
                    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080"
                    let endpoint = ""
                    let payload: any = {}
                    switch (vals.role) {
                      case "famille":
                        endpoint = `${apiUrl}/api/v1/familles`
                        payload = {
                          username: vals.username,
                          email: vals.email,
                          password: vals.password,
                          phone_number: vals.phone_number,
                          family_name: vals.family_name,
                        }
                        break
                      case "enseignant":
                        endpoint = `${apiUrl}/api/v1/enseignants`
                        payload = {
                          username: vals.username,
                          email: vals.email,
                          password: vals.password,
                          phone_number: vals.phone_number,
                          specialization: vals.specialization,
                          qualifications: vals.qualifications,
                        }
                        break
                      default:
                        endpoint = `${apiUrl}/api/v1/users`
                        payload = {
                          username: vals.username,
                          email: vals.email,
                          password: vals.password,
                          phone_number: vals.phone_number,
                          role: "administrator",
                        }
                    }
                    ;(payload as any).__endpoint = endpoint
                    return payload
                  }}
                  method="POST"
                  onSuccess={() => {
                    // refresh lists
                    swrMutate(`${apiUrl}/api/v1/users`)
                    swrMutate(`${apiUrl}/api/v1/enseignants`)
                    swrMutate(`${apiUrl}/api/v1/familles`)
                    close()
                  }}
                  submitLabel="Create"
                />
              )
            }}
          />
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center space-x-2 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-8 pr-10"
            />
            <span className="absolute right-2 top-2.5 text-xs text-muted-foreground">
              {filteredCount}
            </span>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="mb-4">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="administrator">Administrators</TabsTrigger>
            <TabsTrigger value="enseignant">Teachers</TabsTrigger>
            <TabsTrigger value="famille">Families</TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            <DataTableFetcher
              url={`${apiUrl}/api/v1/users`}
              columns={columns}
              actions={actions}
              refreshInterval={30000}
              fetcher={authedFetcher}
              maxHeight={500}
              getRowId={(u) => u.id}
              processData={(rows) => {
                const filtered = rows?.filter(
                  (user) =>
                    user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    user.email.toLowerCase().includes(searchTerm.toLowerCase()),
                )
                setFilteredCount(filtered.length)
                return filtered
              }}
            />
          </TabsContent>

          <TabsContent value="administrator">
            <DataTableFetcher
              url={`${apiUrl}/api/v1/users`}
              columns={columns}
              actions={actions}
              refreshInterval={30000}
              fetcher={authedFetcher}
              maxHeight={500}
              getRowId={(u) => u.id}
              processData={(rows) => {
                const filtered = rows?.filter(
                  (user) =>
                    user.role === "administrator" &&
                    (user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
                      user.email.toLowerCase().includes(searchTerm.toLowerCase())),
                )
                setFilteredCount(filtered.length)
                return filtered
              }}
            />
          </TabsContent>

          <TabsContent value="enseignant">
            <DataTableFetcher
              url={`${apiUrl}/api/v1/enseignants`}
              columns={columns}
              actions={actions}
              refreshInterval={30000}
              fetcher={authedFetcher}
              maxHeight={500}
              getRowId={(u) => u.id}
              processData={(rows) => {
                const filtered = rows?.filter(
                  (user) =>
                    user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    user.email.toLowerCase().includes(searchTerm.toLowerCase()),
                )
                setFilteredCount(filtered.length)
                return filtered
              }}
            />
          </TabsContent>

          <TabsContent value="famille">
            <DataTableFetcher
              url={`${apiUrl}/api/v1/familles`}
              columns={columns}
              actions={actions}
              refreshInterval={30000}
              fetcher={authedFetcher}
              maxHeight={500}
              getRowId={(u) => u.id}
              processData={(rows) => {
                const filtered = rows?.filter(
                  (user) =>
                    user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    user.email.toLowerCase().includes(searchTerm.toLowerCase()),
                )
                setFilteredCount(filtered.length)
                return filtered
              }}
            />
          </TabsContent>
        </Tabs>

        {/* SidePanel for details using schema */}
        <SidePanel<User>
          title="User details"
          endpoint={selectedUserId ? `${apiUrl}/api/v1/users/${selectedUserId}` : null}
          open={Boolean(selectedUserId)}
          onOpenChange={(open) => {
            if (!open) setSelectedUserId(null)
          }}
          fetcher={authedFetcher}
          render={({ data }) => {
            if (!data) return <p>No data</p>

            const baseFields = [
              { label: "Username", value: (data as User).username },
              { label: "Email", value: (data as User).email },
              { label: "Phone", value: (data as User).phone_number || "N/A" },
              { label: "Role", value: (data as User).role },
              { label: "Status", value: (data as User).is_active ? "Active" : "Inactive" },
              { label: "Created", value: new Date((data as User).created_at).toLocaleString() },
            ]

            const addressColumns: DataTableColumn<any>[] = [
              { header: "Street", accessor: "street" },
              { header: "City", accessor: "city" },
              { header: "Country", accessor: "country" },
            ]

            const offerColumns: DataTableColumn<any>[] = [
              { header: "Title", accessor: "title" },
              { header: "Subject", accessor: "subject" },
              { header: "Status", accessor: "status" },
            ]

            return (
              <div className="space-y-6">
                <div className="space-y-1 text-sm">
                  {baseFields.map((f, idx) => (
                    <p key={idx} className="flex gap-1">
                      <span className="font-semibold">{f.label}:</span> {f.value as any}
                    </p>
                  ))}
                </div>

                {(data as any).addresses?.length > 0 && (
                  <div>
                    <h3 className="font-semibold mb-2">Addresses</h3>
                    <DataTable columns={addressColumns} data={(data as any).addresses} maxHeight={200} />
                  </div>
                )}

                {(data as any).administrator?.created_offers?.length > 0 && (
                  <div>
                    <h3 className="font-semibold mb-2">Created Offers</h3>
                    <DataTable
                      columns={offerColumns}
                      data={(data as any).administrator.created_offers}
                      maxHeight={300}
                    />
                  </div>
                )}

                {(data as any).enseignant?.missions?.length > 0 && (
                  <div>
                    <h3 className="font-semibold mb-2">Missions</h3>
                    <DataTable
                      columns={[
                        { header: "Start", accessor: "start_date" },
                        { header: "End", accessor: "end_date" },
                        { header: "Status", accessor: "status" },
                      ]}
                      data={(data as any).enseignant.missions}
                      maxHeight={300}
                    />
                  </div>
                )}
              </div>
            )
          }}
        />
      </CardContent>
    </Card>
  )
}
