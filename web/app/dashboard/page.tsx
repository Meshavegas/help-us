import { DashboardOverview } from "@/components/dashboard/dashboard-overview"
import { ApiMetrics } from "@/components/dashboard/api-metrics"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { QuickActions } from "@/components/dashboard/quick-actions"

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
        <p className="text-muted-foreground">Welcome to your API management dashboard</p>
      </div>

      <DashboardOverview />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <div className="col-span-4">
          <ApiMetrics />
        </div>
        <div className="col-span-3">
          <RecentActivity />
        </div>
      </div>

      <QuickActions />
    </div>
  )
}
