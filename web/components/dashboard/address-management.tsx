"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { MoreHorizontal, Plus, Search, MapPin, Navigation, Home } from "lucide-react"

interface Address {
  id: number
  label: string
  street: string
  city: string
  postalCode: string
  country: string
  latitude: number
  longitude: number
  userId: number
  userName: string
  type: "home" | "school" | "office" | "other"
  isDefault: boolean
  createdDate: string
}

export function AddressManagement() {
  const [addresses, setAddresses] = useState<Address[]>([])
  const [searchTerm, setSearchTerm] = useState("")

  // Mock data
  const mockAddresses: Address[] = [
    {
      id: 1,
      label: "Home Address",
      street: "123 Rue de la Paix",
      city: "Paris",
      postalCode: "75001",
      country: "France",
      latitude: 48.8566,
      longitude: 2.3522,
      userId: 1,
      userName: "John Smith",
      type: "home",
      isDefault: true,
      createdDate: "2024-01-15",
    },
    {
      id: 2,
      label: "School Location",
      street: "456 Avenue des Champs",
      city: "Lyon",
      postalCode: "69001",
      country: "France",
      latitude: 45.764,
      longitude: 4.8357,
      userId: 2,
      userName: "Jane Doe",
      type: "school",
      isDefault: false,
      createdDate: "2024-01-10",
    },
  ]

  useEffect(() => {
    setAddresses(mockAddresses)
  }, [])

  const filteredAddresses = addresses.filter(
    (address) =>
      address.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
      address.street.toLowerCase().includes(searchTerm.toLowerCase()) ||
      address.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
      address.userName.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getTypeBadgeVariant = (type: string) => {
    switch (type) {
      case "home":
        return "default"
      case "school":
        return "secondary"
      case "office":
        return "outline"
      case "other":
        return "outline"
      default:
        return "outline"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "home":
        return <Home className="h-4 w-4" />
      case "school":
        return <MapPin className="h-4 w-4" />
      case "office":
        return <MapPin className="h-4 w-4" />
      default:
        return <MapPin className="h-4 w-4" />
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Addresses</CardTitle>
            <MapPin className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{addresses.length}</div>
            <p className="text-xs text-muted-foreground">All locations</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Home Addresses</CardTitle>
            <Home className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{addresses.filter((a) => a.type === "home").length}</div>
            <p className="text-xs text-muted-foreground">Residential locations</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">School Addresses</CardTitle>
            <MapPin className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{addresses.filter((a) => a.type === "school").length}</div>
            <p className="text-xs text-muted-foreground">Educational locations</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Default Addresses</CardTitle>
            <Navigation className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{addresses.filter((a) => a.isDefault).length}</div>
            <p className="text-xs text-muted-foreground">Primary locations</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Addresses</CardTitle>
              <CardDescription>Manage locations and routing</CardDescription>
            </div>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Address
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search addresses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8"
              />
            </div>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Address</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>User</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Coordinates</TableHead>
                <TableHead>Default</TableHead>
                <TableHead>Created</TableHead>
                <TableHead className="w-[70px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAddresses.map((address) => (
                <TableRow key={address.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{address.label}</div>
                      <div className="text-sm text-muted-foreground">{address.street}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div>{address.city}</div>
                      <div className="text-sm text-muted-foreground">
                        {address.postalCode}, {address.country}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{address.userName}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {getTypeIcon(address.type)}
                      <Badge variant={getTypeBadgeVariant(address.type)}>{address.type}</Badge>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm font-mono">
                      {address.latitude.toFixed(4)}, {address.longitude.toFixed(4)}
                    </div>
                  </TableCell>
                  <TableCell>
                    {address.isDefault && (
                      <Badge variant="outline" className="text-xs">
                        Default
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell>{address.createdDate}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>View on Map</DropdownMenuItem>
                        <DropdownMenuItem>Calculate Route</DropdownMenuItem>
                        <DropdownMenuItem>Geocode Address</DropdownMenuItem>
                        <DropdownMenuItem>Edit Address</DropdownMenuItem>
                        {!address.isDefault && <DropdownMenuItem>Set as Default</DropdownMenuItem>}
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
