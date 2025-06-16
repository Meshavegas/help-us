"use client"

import {
  BarChart3,
  Users,
  Settings,
  Route,
  Home,
  BookOpen,
  GroupIcon as Family,
  GraduationCap,
  Shield,
  Target,
  Briefcase,
  Settings2,
  MapPin,
} from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { useAuth } from "@/components/auth/auth-provider"
import Link from "next/link"
import { usePathname } from "next/navigation"

const menuItems = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: Home,
    roles: ["admin", "teacher", "parent", "child"],
  },
  {
    title: "API Routes",
    url: "/dashboard/api-routes",
    icon: Route,
    roles: ["admin", "teacher"],
  },
  {
    title: "Analytics",
    url: "/dashboard/analytics",
    icon: BarChart3,
    roles: ["admin", "teacher"],
  },
  {
    title: "Users",
    url: "/dashboard/users",
    icon: Users,
    roles: ["admin"],
  },
  {
    title: "Courses",
    url: "/dashboard/courses",
    icon: BookOpen,
    roles: ["admin", "teacher", "parent"],
  },
  {
    title: "Missions",
    url: "/dashboard/missions",
    icon: Target,
    roles: ["admin", "teacher", "parent"],
  },
  {
    title: "Families",
    url: "/dashboard/families",
    icon: Family,
    roles: ["admin", "teacher"],
  },
  {
    title: "Teachers",
    url: "/dashboard/teachers",
    icon: GraduationCap,
    roles: ["admin"],
  },
  {
    title: "Offers",
    url: "/dashboard/offers",
    icon: Briefcase,
    roles: ["admin", "teacher", "parent"],
  },
  {
    title: "Options",
    url: "/dashboard/options",
    icon: Settings2,
    roles: ["admin", "teacher", "parent"],
  },
  {
    title: "Addresses",
    url: "/dashboard/addresses",
    icon: MapPin,
    roles: ["admin", "teacher", "parent"],
  },
  {
    title: "Settings",
    url: "/dashboard/settings",
    icon: Settings,
    roles: ["admin", "teacher", "parent", "child"],
  },
]

export function DashboardSidebar() {
  const { user } = useAuth()
  const pathname = usePathname()

  const filteredMenuItems = menuItems.filter((item) => user && item.roles.includes(user.role))

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2 px-4 py-2">
          <Shield className="h-6 w-6" />
          <span className="font-semibold">API Dashboard</span>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {filteredMenuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={pathname === item.url}>
                    <Link href={item.url}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <div className="px-4 py-2 text-sm text-muted-foreground">
          {user && (
            <div>
              <p className="font-medium">
                {user.firstName} {user.lastName}
              </p>
              <p className="capitalize">{user.role}</p>
            </div>
          )}
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
