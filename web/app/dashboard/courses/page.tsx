import { CourseManagement } from "@/components/dashboard/course-management"
import { RoleGuard } from "@/components/auth/role-guard"

export default function CoursesPage() {
  return (
    <RoleGuard allowedRoles={["admin", "teacher", "parent"]}>
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Courses</h2>
          <p className="text-muted-foreground">Manage courses and schedules</p>
        </div>
        <CourseManagement />
      </div>
    </RoleGuard>
  )
}
