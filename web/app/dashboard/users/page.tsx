import { UserManagement } from "@/components/dashboard/user-management"
import { RoleGuard } from "@/components/auth/role-guard"

export default function UsersPage() {
  return (
    <RoleGuard allowedRoles={["admin"]}>
      <div className="space-y-6 h-full">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">User Management</h2>
          <p className="text-muted-foreground">Manage users, roles, and permissions</p>
        </div>
        <UserManagement />
      </div>
    </RoleGuard>
  )
}
