import { OfferManagement } from "@/components/dashboard/offer-management"

export default function OffersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Offers</h2>
        <p className="text-muted-foreground">Manage teaching offers and opportunities</p>
      </div>
      <OfferManagement />
    </div>
  )
}
