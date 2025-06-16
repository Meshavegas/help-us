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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MoreHorizontal, Plus, Search, Calendar, Clock, MapPin } from "lucide-react"
import { useAuth } from "@/components/auth/auth-provider"
import { useToast } from "@/hooks/use-toast"

// Define interfaces locally to avoid import issues
interface Course {
  id: number
  scheduled_time: string
  duration: number
  location: string
  status: "scheduled" | "completed" | "cancelled" | "in_progress"
  famille_id: number
  enseignant_id: number
  mission_id: number
  address_id: number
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

interface Address {
  id: number
  street: string
  city: string
  postal_code: string
  country: string
}

export function CourseManagement() {
  const [courses, setCourses] = useState<Course[]>([])
  const [enseignants, setEnseignants] = useState<Enseignant[]>([])
  const [addresses, setAddresses] = useState<Address[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [createLoading, setCreateLoading] = useState(false)
  const { user } = useAuth()
  const { toast } = useToast()

  // Form state for creating new course
  const [newCourse, setNewCourse] = useState({
    scheduled_time: "",
    duration: 60,
    location: "",
    enseignant_id: "",
    address_id: "",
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

      const [coursesResponse, enseignantsResponse, addressesResponse] = await Promise.all([
        fetch(`${apiUrl}/api/v1/courses`, { headers }),
        fetch(`${apiUrl}/api/v1/enseignants`, { headers }),
        fetch(`${apiUrl}/api/v1/addresses`, { headers }),
      ])

      if (coursesResponse.ok) {
        const coursesData = await coursesResponse.json()
        setCourses(coursesData || [])
      }

      if (enseignantsResponse.ok) {
        const enseignantsData = await enseignantsResponse.json()
        setEnseignants(enseignantsData || [])
      }

      if (addressesResponse.ok) {
        const addressesData = await addressesResponse.json()
        setAddresses(addressesData || [])
      }
    } catch (error) {
      console.error("Failed to fetch data:", error)
      toast({
        title: "Error",
        description: "Failed to load courses data",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const filteredCourses = courses.filter(
    (course) =>
      course.location.toLowerCase().includes(searchTerm.toLowerCase()) || course.id.toString().includes(searchTerm),
  )

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "scheduled":
        return "default"
      case "completed":
        return "secondary"
      case "cancelled":
        return "destructive"
      case "in_progress":
        return "outline"
      default:
        return "outline"
    }
  }

  const handleCreateCourse = async () => {
    try {
      setCreateLoading(true)
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080"
      const token = localStorage.getItem("token")

      const courseData = {
        scheduled_time: new Date(newCourse.scheduled_time).toISOString(),
        duration: newCourse.duration,
        location: newCourse.location,
        enseignant_id: Number.parseInt(newCourse.enseignant_id),
        address_id: Number.parseInt(newCourse.address_id),
      }

      const response = await fetch(`${apiUrl}/api/v1/courses`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(courseData),
      })

      if (response.ok) {
        toast({
          title: "Success",
          description: "Course created successfully",
        })

        setIsCreateDialogOpen(false)
        setNewCourse({
          scheduled_time: "",
          duration: 60,
          location: "",
          enseignant_id: "",
          address_id: "",
        })

        fetchData()
      } else {
        throw new Error("Failed to create course")
      }
    } catch (error) {
      console.error("Failed to create course:", error)
      toast({
        title: "Error",
        description: "Failed to create course",
        variant: "destructive",
      })
    } finally {
      setCreateLoading(false)
    }
  }

  if (loading) {
    return <div>Loading courses...</div>
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Courses</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{courses.length}</div>
            <p className="text-xs text-muted-foreground">All time</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Scheduled</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{courses.filter((c) => c.status === "scheduled").length}</div>
            <p className="text-xs text-muted-foreground">Upcoming courses</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <Calendar className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{courses.filter((c) => c.status === "completed").length}</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">In Progress</CardTitle>
            <MapPin className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{courses.filter((c) => c.status === "in_progress").length}</div>
            <p className="text-xs text-muted-foreground">Currently active</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Courses</CardTitle>
              <CardDescription>Manage your courses and schedules</CardDescription>
            </div>
            {(user?.role === "administrator" || user?.role === "enseignant") && (
              <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Add Course
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                  <DialogHeader>
                    <DialogTitle>Create New Course</DialogTitle>
                    <DialogDescription>Add a new course to the system</DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid gap-2">
                      <Label htmlFor="scheduled_time">Scheduled Time</Label>
                      <Input
                        id="scheduled_time"
                        type="datetime-local"
                        value={newCourse.scheduled_time}
                        onChange={(e) => setNewCourse({ ...newCourse, scheduled_time: e.target.value })}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="duration">Duration (minutes)</Label>
                      <Input
                        id="duration"
                        type="number"
                        min="30"
                        max="480"
                        value={newCourse.duration}
                        onChange={(e) => setNewCourse({ ...newCourse, duration: Number.parseInt(e.target.value) })}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="location">Location</Label>
                      <Input
                        id="location"
                        placeholder="Course location"
                        value={newCourse.location}
                        onChange={(e) => setNewCourse({ ...newCourse, location: e.target.value })}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="enseignant">Teacher</Label>
                      <Select
                        value={newCourse.enseignant_id}
                        onValueChange={(value) => setNewCourse({ ...newCourse, enseignant_id: value })}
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
                    <div className="grid gap-2">
                      <Label htmlFor="address">Address</Label>
                      <Select
                        value={newCourse.address_id}
                        onValueChange={(value) => setNewCourse({ ...newCourse, address_id: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select address" />
                        </SelectTrigger>
                        <SelectContent>
                          {addresses.map((address) => (
                            <SelectItem key={address.id} value={address.id.toString()}>
                              {address.street}, {address.city}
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
                    <Button onClick={handleCreateCourse} disabled={createLoading}>
                      {createLoading ? "Creating..." : "Create Course"}
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search courses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8"
              />
            </div>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Course ID</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Scheduled Time</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead>Teacher ID</TableHead>
                <TableHead className="w-[70px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCourses.map((course) => (
                <TableRow key={course.id}>
                  <TableCell>
                    <div className="font-medium">#{course.id}</div>
                  </TableCell>
                  <TableCell>{course.location}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusBadgeVariant(course.status)}>{course.status}</Badge>
                  </TableCell>
                  <TableCell>{new Date(course.scheduled_time).toLocaleString()}</TableCell>
                  <TableCell>{course.duration}min</TableCell>
                  <TableCell>{course.enseignant_id}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>Schedule</DropdownMenuItem>
                        <DropdownMenuItem>Validate</DropdownMenuItem>
                        <DropdownMenuItem>Declare</DropdownMenuItem>
                        <DropdownMenuItem>Cancel</DropdownMenuItem>
                        <DropdownMenuItem>View Details</DropdownMenuItem>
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
