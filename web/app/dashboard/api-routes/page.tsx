import { ApiRouteManager } from "@/components/dashboard/api-route-manager"

export default function ApiRoutesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">API Routes</h2>
        <p className="text-muted-foreground">Monitor and manage your API endpoints</p>
      </div>
      <ApiRouteManager />
    </div>
  )
}
