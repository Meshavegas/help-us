"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const activities = [
  {
    user: "John Doe",
    action: "Created new user account",
    time: "2 minutes ago",
    initials: "JD",
  },
  {
    user: "Jane Smith",
    action: "Updated course information",
    time: "5 minutes ago",
    initials: "JS",
  },
  {
    user: "Admin",
    action: "System maintenance completed",
    time: "10 minutes ago",
    initials: "AD",
  },
  {
    user: "Mike Johnson",
    action: "New mission created",
    time: "15 minutes ago",
    initials: "MJ",
  },
  {
    user: "Sarah Wilson",
    action: "Payment processed",
    time: "20 minutes ago",
    initials: "SW",
  },
]

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>Latest actions performed in the system</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity, index) => (
            <div key={index} className="flex items-center space-x-4">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="text-xs">{activity.initials}</AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium leading-none">{activity.user}</p>
                <p className="text-sm text-muted-foreground">{activity.action}</p>
              </div>
              <div className="text-xs text-muted-foreground">{activity.time}</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
