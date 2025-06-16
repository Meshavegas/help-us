"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { MoreHorizontal, Plus, Search, Briefcase, Clock, CheckCircle, XCircle } from "lucide-react"

interface Offer {
  id: number
  title: string
  description: string
  subject: string
  familyId: number
  familyName: string
  budget: number
  duration: string
  location: string
  status: "active" | "closed" | "expired"
  applicants: number
  createdDate: string
  expiryDate: string
}

export function OfferManagement() {
  const [offers, setOffers] = useState<Offer[]>([])
  const [searchTerm, setSearchTerm] = useState("")

  // Mock data
  const mockOffers: Offer[] = [
    {
      id: 1,
      title: "Mathematics Tutor Needed",
      description: "Looking for an experienced math tutor for high school student",
      subject: "Mathematics",
      familyId: 1,
      familyName: "Johnson Family",
      budget: 50,
      duration: "2 hours/week",
      location: "Paris",
      status: "active",
      applicants: 5,
      createdDate: "2024-01-15",
      expiryDate: "2024-02-15",
    },
    {
      id: 2,
      title: "Science Tutoring Package",
      description: "Physics and Chemistry tutoring for exam preparation",
      subject: "Science",
      familyId: 2,
      familyName: "Wilson Family",
      budget: 75,
      duration: "3 hours/week",
      location: "Lyon",
      status: "closed",
      applicants: 8,
      createdDate: "2024-01-10",
      expiryDate: "2024-01-25",
    },
  ]

  useEffect(() => {
    setOffers(mockOffers)
  }, [])

  const filteredOffers = offers.filter(
    (offer) =>
      offer.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      offer.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      offer.familyName.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "active":
        return "default"
      case "closed":
        return "secondary"
      case "expired":
        return "destructive"
      default:
        return "outline"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active":
        return <Briefcase className="h-4 w-4 text-blue-500" />
      case "closed":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "expired":
        return <XCircle className="h-4 w-4 text-red-500" />
      default:
        return <Clock className="h-4 w-4 text-gray-500" />
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Offers</CardTitle>
            <Briefcase className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{offers.length}</div>
            <p className="text-xs text-muted-foreground">All time</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Offers</CardTitle>
            <Briefcase className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{offers.filter((o) => o.status === "active").length}</div>
            <p className="text-xs text-muted-foreground">Currently open</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Closed Offers</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{offers.filter((o) => o.status === "closed").length}</div>
            <p className="text-xs text-muted-foreground">Successfully filled</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Applicants</CardTitle>
            <Briefcase className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{offers.reduce((sum, o) => sum + o.applicants, 0)}</div>
            <p className="text-xs text-muted-foreground">All offers</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Offers</CardTitle>
              <CardDescription>Manage teaching offers and opportunities</CardDescription>
            </div>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Create Offer
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search offers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8"
              />
            </div>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Offer</TableHead>
                <TableHead>Family</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Budget</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Applicants</TableHead>
                <TableHead className="w-[70px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredOffers.map((offer) => (
                <TableRow key={offer.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{offer.title}</div>
                      <div className="text-sm text-muted-foreground">{offer.description}</div>
                    </div>
                  </TableCell>
                  <TableCell>{offer.familyName}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{offer.subject}</Badge>
                  </TableCell>
                  <TableCell>€{offer.budget}/hour</TableCell>
                  <TableCell>{offer.duration}</TableCell>
                  <TableCell>{offer.location}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(offer.status)}
                      <Badge variant={getStatusBadgeVariant(offer.status)}>{offer.status}</Badge>
                    </div>
                  </TableCell>
                  <TableCell>{offer.applicants}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        <DropdownMenuItem>View Applicants</DropdownMenuItem>
                        <DropdownMenuItem>Edit Offer</DropdownMenuItem>
                        {offer.status === "active" && <DropdownMenuItem>Close Offer</DropdownMenuItem>}
                        <DropdownMenuItem className="text-red-600">Delete</DropdownMenuItem>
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
