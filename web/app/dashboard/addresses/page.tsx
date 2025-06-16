import { AddressManagement } from "@/components/dashboard/address-management"

export default function AddressesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Addresses</h2>
        <p className="text-muted-foreground">Manage locations and routing</p>
      </div>
      <AddressManagement />
    </div>
  )
}
