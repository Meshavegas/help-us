"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Activity, AlertCircle, CheckCircle, Clock } from "lucide-react"

const apiRoutes = [
  {
    method: "GET",
    path: "/api/v1/users",
    status: "active",
    responseTime: "120ms",
    requests: 1234,
    errors: 2,
    lastUsed: "2 min ago",
  },
  {
    method: "POST",
    path: "/api/v1/auth/login",
    status: "active",
    responseTime: "89ms",
    requests: 567,
    errors: 0,
    lastUsed: "1 min ago",
  },
  {
    method: "GET",
    path: "/api/v1/courses",
    status: "active",
    responseTime: "156ms",
    requests: 890,
    errors: 5,
    lastUsed: "5 min ago",
  },
  {
    method: "PUT",
    path: "/api/v1/users/:id",
    status: "warning",
    responseTime: "234ms",
    requests: 123,
    errors: 8,
    lastUsed: "10 min ago",
  },
  {
    method: "DELETE",
    path: "/api/v1/missions/:id",
    status: "error",
    responseTime: "500ms",
    requests: 45,
    errors: 15,
    lastUsed: "30 min ago",
  },
]

export function ApiRouteManager() {
  const getMethodBadgeVariant = (method: string) => {
    switch (method) {
      case "GET":
        return "default"
      case "POST":
        return "secondary"
      case "PUT":
        return "outline"
      case "DELETE":
        return "destructive"
      default:
        return "outline"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "warning":
        return <AlertCircle className="h-4 w-4 text-yellow-500" />
      case "error":
        return <AlertCircle className="h-4 w-4 text-red-500" />
      default:
        return <Clock className="h-4 w-4 text-gray-500" />
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Routes</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">28</div>
            <p className="text-xs text-muted-foreground">All endpoints registered</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Routes</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">25</div>
            <p className="text-xs text-muted-foreground">89% operational</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Warning Routes</CardTitle>
            <AlertCircle className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-muted-foreground">Need attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Error Routes</CardTitle>
            <AlertCircle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1</div>
            <p className="text-xs text-muted-foreground">Requires immediate action</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>API Routes</CardTitle>
          <CardDescription>Monitor and manage your API endpoints</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Method</TableHead>
                <TableHead>Path</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Response Time</TableHead>
                <TableHead>Requests</TableHead>
                <TableHead>Errors</TableHead>
                <TableHead>Last Used</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {apiRoutes.map((route, index) => (
                <TableRow key={index}>
                  <TableCell>
                    <Badge variant={getMethodBadgeVariant(route.method)}>{route.method}</Badge>
                  </TableCell>
                  <TableCell className="font-mono text-sm">{route.path}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(route.status)}
                      <span className="capitalize">{route.status}</span>
                    </div>
                  </TableCell>
                  <TableCell>{route.responseTime}</TableCell>
                  <TableCell>{route.requests.toLocaleString()}</TableCell>
                  <TableCell>
                    <span className={route.errors > 0 ? "text-red-600" : "text-green-600"}>{route.errors}</span>
                  </TableCell>
                  <TableCell>{route.lastUsed}</TableCell>
                  <TableCell>
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
