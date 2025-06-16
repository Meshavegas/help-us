import { TeacherManagement } from "@/components/dashboard/teacher-management"
import { RoleGuard } from "@/components/auth/role-guard"

export default function TeachersPage() {
  return (
    <RoleGuard allowedRoles={["admin"]}>
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Teachers</h2>
          <p className="text-muted-foreground">Manage teacher accounts and assignments</p>
        </div>
        <TeacherManagement />
      </div>
    </RoleGuard>
  )
}
