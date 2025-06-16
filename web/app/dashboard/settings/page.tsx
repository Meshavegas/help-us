import { SettingsManagement } from "@/components/dashboard/settings-management"

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Settings</h2>
        <p className="text-muted-foreground">Configure your account and preferences</p>
      </div>
      <SettingsManagement />
    </div>
  )
}
