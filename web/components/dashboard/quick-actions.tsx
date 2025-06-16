"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, BookOpen, Settings } from "lucide-react"
import { useAuth } from "@/components/auth/auth-provider"

export function QuickActions() {
  const { user } = useAuth()

  const actions = [
    {
      title: "Add New User",
      description: "Create a new user account",
      icon: Users,
      roles: ["admin"],
      action: () => console.log("Add user"),
    },
    {
      title: "Create Course",
      description: "Set up a new course",
      icon: BookOpen,
      roles: ["admin", "teacher"],
      action: () => console.log("Create course"),
    },
    {
      title: "System Settings",
      description: "Configure system preferences",
      icon: Settings,
      roles: ["admin"],
      action: () => console.log("Settings"),
    },
  ]

  const filteredActions = actions.filter((action) => user && action.roles.includes(user.role))

  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
        <CardDescription>Frequently used actions for your role</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredActions.map((action, index) => (
            <Button
              key={index}
              variant="outline"
              className="h-auto p-4 flex flex-col items-start space-y-2"
              onClick={action.action}
            >
              <action.icon className="h-5 w-5" />
              <div className="text-left">
                <div className="font-medium">{action.title}</div>
                <div className="text-sm text-muted-foreground">{action.description}</div>
              </div>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
