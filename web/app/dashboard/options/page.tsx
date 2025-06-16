import { OptionManagement } from "@/components/dashboard/option-management"

export default function OptionsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Options</h2>
        <p className="text-muted-foreground">Manage course options and preferences</p>
      </div>
      <OptionManagement />
    </div>
  )
}
