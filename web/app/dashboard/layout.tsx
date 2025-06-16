import type React from "react"
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { ProtectedRoute } from "@/components/auth/protected-route"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ProtectedRoute>
      <SidebarProvider>
        <DashboardSidebar />
        <SidebarInset>
          <div className="flex flex-col max-h-screen overflow-hidden">

          <DashboardHeader />
          <main className="flex-1 space-y-4 p-4 md:p-8 pt-6 min-h-[calc(100vh-109px)]">{children}</main>
          <div className="h-10 bg-secondary border-t flex items-center justify-center">
            <p className="text-sm text-muted-foreground">HelpUS - 2025</p>
          </div>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </ProtectedRoute>
  )
}
