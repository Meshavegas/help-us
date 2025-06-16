import { MissionManagement } from "@/components/dashboard/mission-management"

export default function MissionsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Missions</h2>
        <p className="text-muted-foreground">Manage educational missions and assignments</p>
      </div>
      <MissionManagement />
    </div>
  )
}
