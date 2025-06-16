import { FamilyManagement } from "@/components/dashboard/family-management"
import { RoleGuard } from "@/components/auth/role-guard"

export default function FamiliesPage() {
  return (
    <RoleGuard allowedRoles={["admin", "teacher"]}>
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Families</h2>
          <p className="text-muted-foreground">Manage family accounts and relationships</p>
        </div>
        <FamilyManagement />
      </div>
    </RoleGuard>
  )
}
