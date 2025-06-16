"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MoreHorizontal, Plus, Search, Target, Clock, CheckCircle, AlertCircle } from "lucide-react"
import { useAuth } from "@/components/auth/auth-provider"
import { useToast } from "@/hooks/use-toast"

// Define interfaces locally
interface Mission {
  id: number
  start_date: string
  end_date?: string
  status: "active" | "completed" | "stopped" | "paused"
  description: string
  famille_id: number
  enseignant_id: number
  created_at: string
  updated_at: string
}

interface Enseignant {
  user_id: number
  specialization: string
  qualifications: string
  user?: {
    username: string
    email: string
  }
}

interface Famille {
  user_id: number
  family_name: string
  user?: {
    username: string
    email: string
  }
}

export function MissionManagement() {
  const [missions, setMissions] = useState<Mission[]>([])
  const [enseignants, setEnseignants] = useState<Enseignant[]>([])
  const [familles, setFamilles] = useState<Famille[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [createLoading, setCreateLoading] = useState(false)
  const { user } = useAuth()
  const { toast } = useToast()

  // Form state for creating new mission
  const [newMission, setNewMission] = useState({
    start_date: "",
    end_date: "",
    description: "",
    enseignant_id: "",
  })

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080"
      const token = localStorage.getItem("token")

      const headers: HeadersInit = {
        "Content-Type": "application/json",
      }

      if (token) {
        headers.Authorization = `Bearer ${token}`
      }

      const [missionsResponse, enseignantsResponse, famillesResponse] = await Promise.all([
        fetch(`${apiUrl}/api/v1/missions`, { headers }),
        fetch(`${apiUrl}/api/v1/enseignants`, { headers }),
        fetch(`${apiUrl}/api/v1/familles`, { headers }),
      ])

      if (missionsResponse.ok) {
        const missionsData = await missionsResponse.json()
        setMissions(missionsData || [])
      }

      if (enseignantsResponse.ok) {
        const enseignantsData = await enseignantsResponse.json()
        setEnseignants(enseignantsData || [])
      }

      if (famillesResponse.ok) {
        const famillesData = await famillesResponse.json()
        setFamilles(famillesData || [])
      }
    } catch (error) {
      console.error("Failed to fetch data:", error)
      toast({
        title: "Error",
        description: "Failed to load missions data",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const filteredMissions = missions.filter(
    (mission) =>
      mission.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      mission.id.toString().includes(searchTerm),
  )

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "active":
        return "default"
      case "completed":
        return "secondary"
      case "paused":
        return "outline"
      case "stopped":
        return "destructive"
      default:
        return "outline"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active":
        return <Target className="h-4 w-4 text-blue-500" />
      case "completed":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "paused":
        return <Clock className="h-4 w-4 text-yellow-500" />
      case "stopped":
        return <AlertCircle className="h-4 w-4 text-red-500" />
      default:
        return <Clock className="h-4 w-4 text-gray-500" />
    }
  }

  const handleCreateMission = async () => {
    try {
      setCreateLoading(true)
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080"
      const token = localStorage.getItem("token")

      const missionData = {
        start_date: new Date(newMission.start_date).toISOString(),
        end_date: newMission.end_date ? new Date(newMission.end_date).toISOString() : null,
        description: newMission.description,
        enseignant_id: Number.parseInt(newMission.enseignant_id),
      }

      const response = await fetch(`${apiUrl}/api/v1/missions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(missionData),
      })

      if (response.ok) {
        toast({
          title: "Success",
          description: "Mission created successfully",
        })

        setIsCreateDialogOpen(false)
        setNewMission({
          start_date: "",
          end_date: "",
          description: "",
          enseignant_id: "",
        })

        fetchData()
      } else {
        throw new Error("Failed to create mission")
      }
    } catch (error) {
      console.error("Failed to create mission:", error)
      toast({
        title: "Error",
        description: "Failed to create mission",
        variant: "destructive",
      })
    } finally {
      setCreateLoading(false)
    }
  }

  const handleStopMission = async (missionId: number) => {
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080"
      const token = localStorage.getItem("token")

      const response = await fetch(`${apiUrl}/api/v1/missions/${missionId}/stop`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.ok) {
        toast({
          title: "Success",
          description: "Mission stopped successfully",
        })
        fetchData()
      } else {
        throw new Error("Failed to stop mission")
      }
    } catch (error) {
      console.error("Failed to stop mission:", error)
      toast({
        title: "Error",
        description: "Failed to stop mission",
        variant: "destructive",
      })
    }
  }

  const handleExtendMission = async (missionId: number) => {
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080"
      const token = localStorage.getItem("token")

      const newEndDate = new Date()
      newEndDate.setMonth(newEndDate.getMonth() + 1) // Extend by 1 month

      const response = await fetch(`${apiUrl}/api/v1/missions/${missionId}/extend`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          new_end_date: newEndDate.toISOString(),
        }),
      })

      if (response.ok) {
        toast({
          title: "Success",
          description: "Mission extended successfully",
        })
        fetchData()
      } else {
        throw new Error("Failed to extend mission")
      }
    } catch (error) {
      console.error("Failed to extend mission:", error)
      toast({
        title: "Error",
        description: "Failed to extend mission",
        variant: "destructive",
      })
    }
  }

  if (loading) {
    return <div>Loading missions...</div>
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Missions</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{missions.length}</div>
            <p className="text-xs text-muted-foreground">All time</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Missions</CardTitle>
            <Target className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{missions.filter((m) => m.status === "active").length}</div>
            <p className="text-xs text-muted-foreground">Currently running</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{missions.filter((m) => m.status === "completed").length}</div>
            <p className="text-xs text-muted-foreground">Successfully finished</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Paused</CardTitle>
            <Clock className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{missions.filter((m) => m.status === "paused").length}</div>
            <p className="text-xs text-muted-foreground">Temporarily paused</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Missions</CardTitle>
              <CardDescription>Manage educational missions and assignments</CardDescription>
            </div>
            <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Create Mission
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Create New Mission</DialogTitle>
                  <DialogDescription>Set up a new educational mission</DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="start_date">Start Date</Label>
                    <Input
                      id="start_date"
                      type="date"
                      value={newMission.start_date}
                      onChange={(e) => setNewMission({ ...newMission, start_date: e.target.value })}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="end_date">End Date (Optional)</Label>
                    <Input
                      id="end_date"
                      type="date"
                      value={newMission.end_date}
                      onChange={(e) => setNewMission({ ...newMission, end_date: e.target.value })}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      placeholder="Mission description"
                      value={newMission.description}
                      onChange={(e) => setNewMission({ ...newMission, description: e.target.value })}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="enseignant">Teacher</Label>
                    <Select
                      value={newMission.enseignant_id}
                      onValueChange={(value) => setNewMission({ ...newMission, enseignant_id: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select teacher" />
                      </SelectTrigger>
                      <SelectContent>
                        {enseignants.map((enseignant) => (
                          <SelectItem key={enseignant.user_id} value={enseignant.user_id.toString()}>
                            {enseignant.user?.username || `Teacher ${enseignant.user_id}`}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleCreateMission} disabled={createLoading}>
                    {createLoading ? "Creating..." : "Create Mission"}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search missions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8"
              />
            </div>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Mission</TableHead>
                <TableHead>Family ID</TableHead>
                <TableHead>Teacher ID</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Start Date</TableHead>
                <TableHead>End Date</TableHead>
                <TableHead className="w-[70px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredMissions.map((mission) => (
                <TableRow key={mission.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">Mission #{mission.id}</div>
                      <div className="text-sm text-muted-foreground">{mission.description}</div>
                    </div>
                  </TableCell>
                  <TableCell>{mission.famille_id}</TableCell>
                  <TableCell>{mission.enseignant_id}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(mission.status)}
                      <Badge variant={getStatusBadgeVariant(mission.status)}>{mission.status}</Badge>
                    </div>
                  </TableCell>
                  <TableCell>{new Date(mission.start_date).toLocaleDateString()}</TableCell>
                  <TableCell>
                    {mission.end_date ? new Date(mission.end_date).toLocaleDateString() : "Ongoing"}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        <DropdownMenuItem>Edit Mission</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleExtendMission(mission.id)}>
                          Extend Mission
                        </DropdownMenuItem>
                        <DropdownMenuItem>Pause Mission</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleStopMission(mission.id)}>Stop Mission</DropdownMenuItem>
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
