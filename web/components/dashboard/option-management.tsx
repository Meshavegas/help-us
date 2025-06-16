"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { MoreHorizontal, Plus, Search, Settings, Clock, CheckCircle, XCircle, AlertCircle } from "lucide-react"

interface Option {
  id: number
  title: string
  description: string
  offerId: number
  offerTitle: string
  teacherId: number
  teacherName: string
  familyId: number
  familyName: string
  status: "pending" | "accepted" | "declined" | "cancelled" | "expired"
  proposedRate: number
  proposedSchedule: string
  createdDate: string
  expiryDate: string
}

export function OptionManagement() {
  const [options, setOptions] = useState<Option[]>([])
  const [searchTerm, setSearchTerm] = useState("")

  // Mock data
  const mockOptions: Option[] = [
    {
      id: 1,
      title: "Mathematics Tutoring Proposal",
      description: "Comprehensive math tutoring with flexible schedule",
      offerId: 1,
      offerTitle: "Mathematics Tutor Needed",
      teacherId: 1,
      teacherName: "John Smith",
      familyId: 1,
      familyName: "Johnson Family",
      status: "pending",
      proposedRate: 55,
      proposedSchedule: "Tuesdays and Thursdays, 4-6 PM",
      createdDate: "2024-01-16",
      expiryDate: "2024-01-23",
    },
    {
      id: 2,
      title: "Science Tutoring Package",
      description: "Physics and Chemistry intensive course",
      offerId: 2,
      offerTitle: "Science Tutoring Package",
      teacherId: 2,
      teacherName: "Jane Doe",
      familyId: 2,
      familyName: "Wilson Family",
      status: "accepted",
      proposedRate: 75,
      proposedSchedule: "Weekends, 2-5 PM",
      createdDate: "2024-01-12",
      expiryDate: "2024-01-19",
    },
  ]

  useEffect(() => {
    setOptions(mockOptions)
  }, [])

  const filteredOptions = options.filter(
    (option) =>
      option.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      option.teacherName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      option.familyName.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "pending":
        return "outline"
      case "accepted":
        return "default"
      case "declined":
        return "secondary"
      case "cancelled":
        return "destructive"
      case "expired":
        return "destructive"
      default:
        return "outline"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock className="h-4 w-4 text-yellow-500" />
      case "accepted":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "declined":
        return <XCircle className="h-4 w-4 text-red-500" />
      case "cancelled":
        return <XCircle className="h-4 w-4 text-red-500" />
      case "expired":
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
            <CardTitle className="text-sm font-medium">Total Options</CardTitle>
            <Settings className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{options.length}</div>
            <p className="text-xs text-muted-foreground">All proposals</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Clock className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{options.filter((o) => o.status === "pending").length}</div>
            <p className="text-xs text-muted-foreground">Awaiting response</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Accepted</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{options.filter((o) => o.status === "accepted").length}</div>
            <p className="text-xs text-muted-foreground">Successfully matched</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Expiring Soon</CardTitle>
            <AlertCircle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {
                options.filter(
                  (o) => o.status === "pending" && new Date(o.expiryDate) < new Date(Date.now() + 24 * 60 * 60 * 1000),
                ).length
              }
            </div>
            <p className="text-xs text-muted-foreground">Within 24 hours</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Options</CardTitle>
              <CardDescription>Manage course options and preferences</CardDescription>
            </div>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Create Option
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search options..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8"
              />
            </div>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Option</TableHead>
                <TableHead>Offer</TableHead>
                <TableHead>Teacher</TableHead>
                <TableHead>Family</TableHead>
                <TableHead>Rate</TableHead>
                <TableHead>Schedule</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Expires</TableHead>
                <TableHead className="w-[70px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredOptions.map((option) => (
                <TableRow key={option.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{option.title}</div>
                      <div className="text-sm text-muted-foreground">{option.description}</div>
                    </div>
                  </TableCell>
                  <TableCell>{option.offerTitle}</TableCell>
                  <TableCell>{option.teacherName}</TableCell>
                  <TableCell>{option.familyName}</TableCell>
                  <TableCell>€{option.proposedRate}/hour</TableCell>
                  <TableCell>{option.proposedSchedule}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(option.status)}
                      <Badge variant={getStatusBadgeVariant(option.status)}>{option.status}</Badge>
                    </div>
                  </TableCell>
                  <TableCell>{option.expiryDate}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        {option.status === "pending" && (
                          <>
                            <DropdownMenuItem className="text-green-600">Accept</DropdownMenuItem>
                            <DropdownMenuItem className="text-red-600">Decline</DropdownMenuItem>
                          </>
                        )}
                        <DropdownMenuItem>Edit Option</DropdownMenuItem>
                        <DropdownMenuItem className="text-red-600">Cancel</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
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
