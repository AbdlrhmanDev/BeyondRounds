"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { AuthGuard } from "@/components/auth-guard"
import { useToast } from "@/hooks/use-toast"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import {
  Users,
  FileCheck,
  AlertTriangle,
  TrendingUp,
  Search,
  CheckCircle,
  XCircle,
  Play,
  Eye,
  MoreHorizontal,
  Shield,
  Activity,
} from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface Verification {
  id: string
  name: string
  email: string
  city: string
  specialty: string
  documentUrl: string
  status: "pending" | "approved" | "rejected"
  submittedAt: Date
}

interface User {
  id: string
  name: string
  email: string
  city: string
  specialty: string
  status: "active" | "inactive" | "suspended"
  joinedAt: Date
  lastActive: Date
}

interface Group {
  id: string
  theme: string
  city: string
  members: string[]
  status: "active" | "completed" | "upcoming"
  createdAt: Date
}

interface Report {
  id: string
  reporterName: string
  reportedName: string
  reason: string
  status: "pending" | "resolved" | "dismissed"
  createdAt: Date
}

export default function AdminPage() {
  const { toast } = useToast()
  const [searchTerm, setSearchTerm] = useState("")
  const [cityFilter, setCityFilter] = useState("all")
  const [specialtyFilter, setSpecialtyFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")

  // Mock data
  const mockVerifications: Verification[] = [
    {
      id: "1",
      name: "Dr. Sarah Chen",
      email: "sarah.chen@hospital.com",
      city: "Berlin",
      specialty: "Cardiology",
      documentUrl: "/placeholder.svg",
      status: "pending",
      submittedAt: new Date("2024-01-20"),
    },
    {
      id: "2",
      name: "Dr. Michael Rodriguez",
      email: "m.rodriguez@clinic.com",
      city: "Munich",
      specialty: "Emergency Medicine",
      documentUrl: "/placeholder.svg",
      status: "pending",
      submittedAt: new Date("2024-01-19"),
    },
    {
      id: "3",
      name: "Dr. Lisa Thompson",
      email: "lisa.t@medical.com",
      city: "Hamburg",
      specialty: "Pediatrics",
      documentUrl: "/placeholder.svg",
      status: "approved",
      submittedAt: new Date("2024-01-18"),
    },
  ]

  const mockUsers: User[] = [
    {
      id: "1",
      name: "Dr. Sarah Chen",
      email: "sarah.chen@hospital.com",
      city: "Berlin",
      specialty: "Cardiology",
      status: "active",
      joinedAt: new Date("2024-01-15"),
      lastActive: new Date("2024-01-20"),
    },
    {
      id: "2",
      name: "Dr. Michael Rodriguez",
      email: "m.rodriguez@clinic.com",
      city: "Munich",
      specialty: "Emergency Medicine",
      status: "active",
      joinedAt: new Date("2024-01-10"),
      lastActive: new Date("2024-01-19"),
    },
    {
      id: "3",
      name: "Dr. Lisa Thompson",
      email: "lisa.t@medical.com",
      city: "Hamburg",
      specialty: "Pediatrics",
      status: "inactive",
      joinedAt: new Date("2024-01-05"),
      lastActive: new Date("2024-01-15"),
    },
  ]

  const mockGroups: Group[] = [
    {
      id: "group-1",
      theme: "Food Enthusiasts",
      city: "Berlin",
      members: ["Dr. Sarah Chen", "Dr. Michael Rodriguez", "Dr. Lisa Thompson"],
      status: "active",
      createdAt: new Date("2024-01-15"),
    },
    {
      id: "group-2",
      theme: "Outdoor Adventures",
      city: "Munich",
      members: ["Dr. Anna Schmidt", "Dr. Tom Wilson"],
      status: "upcoming",
      createdAt: new Date("2024-01-20"),
    },
  ]

  const mockReports: Report[] = [
    {
      id: "1",
      reporterName: "Dr. Sarah Chen",
      reportedName: "Dr. John Doe",
      reason: "Inappropriate behavior in group chat",
      status: "pending",
      createdAt: new Date("2024-01-19"),
    },
    {
      id: "2",
      reporterName: "Dr. Lisa Thompson",
      reportedName: "Dr. Mark Smith",
      reason: "No-show to planned meetup",
      status: "resolved",
      createdAt: new Date("2024-01-18"),
    },
  ]

  const handleApproveVerification = (id: string) => {
    toast({
      title: "Verification approved",
      description: "User has been approved and can now access the platform.",
    })
  }

  const handleRejectVerification = (id: string) => {
    toast({
      title: "Verification rejected",
      description: "User has been notified and can resubmit documents.",
    })
  }

  const handleRunMatching = () => {
    toast({
      title: "Matching algorithm started",
      description: "New groups are being created. This may take a few minutes.",
    })
  }

  const handleSuspendUser = (id: string) => {
    toast({
      title: "User suspended",
      description: "User account has been temporarily suspended.",
    })
  }

  const handleResolveReport = (id: string) => {
    toast({
      title: "Report resolved",
      description: "Report has been marked as resolved.",
    })
  }

  const filteredUsers = mockUsers.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCity = cityFilter === "all" || user.city === cityFilter
    const matchesSpecialty = specialtyFilter === "all" || user.specialty === specialtyFilter
    const matchesStatus = statusFilter === "all" || user.status === statusFilter
    return matchesSearch && matchesCity && matchesSpecialty && matchesStatus
  })

  return (
    <AuthGuard allowedRoles={["admin"]}>
      <div className="min-h-screen relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-muted/10 to-primary/5"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(120,119,198,0.05),transparent_50%)]"></div>

        <div className="relative z-10">
          <Navigation />

          <main className="container py-12">
            <div className="mb-12">
              <div className="flex items-center space-x-4 mb-4">
                <div className="p-3 rounded-2xl bg-primary/10 shadow-elegant">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h1 className="text-4xl md:text-5xl font-heading font-bold">Admin Dashboard</h1>
                  <p className="text-xl text-muted-foreground">Manage users, verifications, and platform operations</p>
                </div>
              </div>
            </div>

            <Tabs defaultValue="verifications" className="space-y-8">
              <TabsList className="grid w-full grid-cols-4 h-14 bg-muted/30 shadow-elegant">
                <TabsTrigger value="verifications" className="text-base font-medium">
                  Verifications
                </TabsTrigger>
                <TabsTrigger value="matches" className="text-base font-medium">
                  Matches
                </TabsTrigger>
                <TabsTrigger value="users" className="text-base font-medium">
                  Users
                </TabsTrigger>
                <TabsTrigger value="reports" className="text-base font-medium">
                  Reports
                </TabsTrigger>
              </TabsList>

              {/* Verifications Tab */}
              <TabsContent value="verifications" className="space-y-8">
                <Card className="shadow-elegant-lg border-0 bg-background/80 backdrop-blur-sm">
                  <CardHeader className="pb-6">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <FileCheck className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-2xl font-heading">Pending Verifications</CardTitle>
                        <CardDescription className="text-lg">
                          Review and approve medical license verifications
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="rounded-xl border border-border/50 overflow-hidden">
                      <Table>
                        <TableHeader>
                          <TableRow className="bg-muted/30">
                            <TableHead className="font-semibold">Doctor</TableHead>
                            <TableHead className="font-semibold">City</TableHead>
                            <TableHead className="font-semibold">Specialty</TableHead>
                            <TableHead className="font-semibold">Submitted</TableHead>
                            <TableHead className="font-semibold">Document</TableHead>
                            <TableHead className="font-semibold">Status</TableHead>
                            <TableHead className="font-semibold">Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {mockVerifications.map((verification) => (
                            <TableRow key={verification.id} className="hover:bg-muted/20 transition-colors">
                              <TableCell>
                                <div>
                                  <p className="font-medium text-base">{verification.name}</p>
                                  <p className="text-sm text-muted-foreground">{verification.email}</p>
                                </div>
                              </TableCell>
                              <TableCell className="font-medium">{verification.city}</TableCell>
                              <TableCell className="font-medium">{verification.specialty}</TableCell>
                              <TableCell>{verification.submittedAt.toLocaleDateString()}</TableCell>
                              <TableCell>
                                <Button variant="outline" size="sm" className="bg-background/50">
                                  <Eye className="h-4 w-4 mr-2" />
                                  View
                                </Button>
                              </TableCell>
                              <TableCell>
                                <Badge
                                  variant={
                                    verification.status === "approved"
                                      ? "default"
                                      : verification.status === "rejected"
                                        ? "destructive"
                                        : "secondary"
                                  }
                                  className="px-3 py-1"
                                >
                                  {verification.status}
                                </Badge>
                              </TableCell>
                              <TableCell>
                                {verification.status === "pending" && (
                                  <div className="flex space-x-2">
                                    <Button
                                      size="sm"
                                      className="shadow-elegant"
                                      onClick={() => handleApproveVerification(verification.id)}
                                    >
                                      <CheckCircle className="h-4 w-4 mr-2" />
                                      Approve
                                    </Button>
                                    <Button
                                      size="sm"
                                      variant="destructive"
                                      onClick={() => handleRejectVerification(verification.id)}
                                    >
                                      <XCircle className="h-4 w-4 mr-2" />
                                      Reject
                                    </Button>
                                  </div>
                                )}
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Matches Tab */}
              <TabsContent value="matches" className="space-y-8">
                <Card className="shadow-elegant-lg border-0 bg-background/80 backdrop-blur-sm">
                  <CardHeader className="pb-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 rounded-lg bg-primary/10">
                          <Users className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <CardTitle className="text-2xl font-heading">Group Management</CardTitle>
                          <CardDescription className="text-lg">
                            Manage active groups and run matching algorithm
                          </CardDescription>
                        </div>
                      </div>
                      <Button
                        size="lg"
                        className="shadow-elegant hover:shadow-elegant-lg transition-all"
                        onClick={handleRunMatching}
                      >
                        <Play className="h-5 w-5 mr-2" />
                        Run Matching Now
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {mockGroups.map((group) => (
                        <Card key={group.id} className="border border-border/50 bg-background/50">
                          <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-6">
                                <div className="flex -space-x-3">
                                  {group.members.slice(0, 3).map((member, index) => (
                                    <Avatar key={index} className="border-2 border-background h-12 w-12">
                                      <AvatarFallback className="bg-primary/10 text-primary font-medium">
                                        {member.split(" ")[1]?.[0] || "D"}
                                      </AvatarFallback>
                                    </Avatar>
                                  ))}
                                </div>
                                <div>
                                  <p className="font-semibold text-lg">{group.theme}</p>
                                  <p className="text-muted-foreground">
                                    {group.city} • {group.members.length} members • Created{" "}
                                    {group.createdAt.toLocaleDateString()}
                                  </p>
                                </div>
                              </div>
                              <div className="flex items-center space-x-3">
                                <Badge
                                  variant={
                                    group.status === "active"
                                      ? "default"
                                      : group.status === "completed"
                                        ? "secondary"
                                        : "outline"
                                  }
                                  className="px-3 py-1"
                                >
                                  {group.status}
                                </Badge>
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="icon" className="bg-background/50">
                                      <MoreHorizontal className="h-4 w-4" />
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent>
                                    <DropdownMenuItem>View Details</DropdownMenuItem>
                                    <DropdownMenuItem>Send Message</DropdownMenuItem>
                                    <DropdownMenuItem className="text-destructive">Dissolve Group</DropdownMenuItem>
                                  </DropdownMenuContent>
                                </DropdownMenu>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Users Tab */}
              <TabsContent value="users" className="space-y-8">
                <Card className="shadow-elegant-lg border-0 bg-background/80 backdrop-blur-sm">
                  <CardHeader className="pb-6">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Users className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-2xl font-heading">User Management</CardTitle>
                        <CardDescription className="text-lg">View and manage all platform users</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8 p-6 rounded-xl bg-muted/30 border border-border/50">
                      <div className="lg:col-span-2">
                        <div className="relative">
                          <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                          <Input
                            placeholder="Search users..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 h-11 bg-background/50 border-border/50"
                          />
                        </div>
                      </div>
                      <Select value={cityFilter} onValueChange={setCityFilter}>
                        <SelectTrigger className="h-11 bg-background/50 border-border/50">
                          <SelectValue placeholder="Filter by city" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Cities</SelectItem>
                          <SelectItem value="Berlin">Berlin</SelectItem>
                          <SelectItem value="Munich">Munich</SelectItem>
                          <SelectItem value="Hamburg">Hamburg</SelectItem>
                        </SelectContent>
                      </Select>
                      <Select value={specialtyFilter} onValueChange={setSpecialtyFilter}>
                        <SelectTrigger className="h-11 bg-background/50 border-border/50">
                          <SelectValue placeholder="Filter by specialty" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Specialties</SelectItem>
                          <SelectItem value="Cardiology">Cardiology</SelectItem>
                          <SelectItem value="Emergency Medicine">Emergency Medicine</SelectItem>
                          <SelectItem value="Pediatrics">Pediatrics</SelectItem>
                        </SelectContent>
                      </Select>
                      <Select value={statusFilter} onValueChange={setStatusFilter}>
                        <SelectTrigger className="h-11 bg-background/50 border-border/50">
                          <SelectValue placeholder="Filter by status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Statuses</SelectItem>
                          <SelectItem value="active">Active</SelectItem>
                          <SelectItem value="inactive">Inactive</SelectItem>
                          <SelectItem value="suspended">Suspended</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="rounded-xl border border-border/50 overflow-hidden">
                      <Table>
                        <TableHeader>
                          <TableRow className="bg-muted/30">
                            <TableHead className="font-semibold">User</TableHead>
                            <TableHead className="font-semibold">City</TableHead>
                            <TableHead className="font-semibold">Specialty</TableHead>
                            <TableHead className="font-semibold">Status</TableHead>
                            <TableHead className="font-semibold">Joined</TableHead>
                            <TableHead className="font-semibold">Last Active</TableHead>
                            <TableHead className="font-semibold">Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {filteredUsers.map((user) => (
                            <TableRow key={user.id} className="hover:bg-muted/20 transition-colors">
                              <TableCell>
                                <div className="flex items-center space-x-3">
                                  <Avatar className="h-10 w-10">
                                    <AvatarFallback className="bg-primary/10 text-primary font-medium">
                                      {user.name.split(" ")[1]?.[0] || "D"}
                                    </AvatarFallback>
                                  </Avatar>
                                  <div>
                                    <p className="font-medium text-base">{user.name}</p>
                                    <p className="text-sm text-muted-foreground">{user.email}</p>
                                  </div>
                                </div>
                              </TableCell>
                              <TableCell className="font-medium">{user.city}</TableCell>
                              <TableCell className="font-medium">{user.specialty}</TableCell>
                              <TableCell>
                                <Badge
                                  variant={
                                    user.status === "active"
                                      ? "default"
                                      : user.status === "suspended"
                                        ? "destructive"
                                        : "secondary"
                                  }
                                  className="px-3 py-1"
                                >
                                  {user.status}
                                </Badge>
                              </TableCell>
                              <TableCell>{user.joinedAt.toLocaleDateString()}</TableCell>
                              <TableCell>{user.lastActive.toLocaleDateString()}</TableCell>
                              <TableCell>
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="icon" className="bg-background/50">
                                      <MoreHorizontal className="h-4 w-4" />
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent>
                                    <DropdownMenuItem>View Profile</DropdownMenuItem>
                                    <DropdownMenuItem>Send Message</DropdownMenuItem>
                                    <DropdownMenuItem
                                      className="text-destructive"
                                      onClick={() => handleSuspendUser(user.id)}
                                    >
                                      Suspend User
                                    </DropdownMenuItem>
                                  </DropdownMenuContent>
                                </DropdownMenu>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Reports Tab */}
              <TabsContent value="reports" className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <Card className="shadow-elegant border-0 bg-background/80 backdrop-blur-sm">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="p-2 rounded-lg bg-primary/10">
                          <Users className="h-6 w-6 text-primary" />
                        </div>
                        <div className="text-right">
                          <p className="text-3xl font-bold font-heading">1,247</p>
                          <p className="text-sm font-medium text-muted-foreground">Total Users</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="flex items-center space-x-1">
                          <TrendingUp className="h-4 w-4 text-green-600" />
                          <span className="text-sm font-medium text-green-600">+12%</span>
                        </div>
                        <span className="text-sm text-muted-foreground">from last month</span>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="shadow-elegant border-0 bg-background/80 backdrop-blur-sm">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="p-2 rounded-lg bg-primary/10">
                          <Activity className="h-6 w-6 text-primary" />
                        </div>
                        <div className="text-right">
                          <p className="text-3xl font-bold font-heading">89</p>
                          <p className="text-sm font-medium text-muted-foreground">Active Groups</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="flex items-center space-x-1">
                          <TrendingUp className="h-4 w-4 text-green-600" />
                          <span className="text-sm font-medium text-green-600">+8%</span>
                        </div>
                        <span className="text-sm text-muted-foreground">from last week</span>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="shadow-elegant border-0 bg-background/80 backdrop-blur-sm">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="p-2 rounded-lg bg-orange-100">
                          <FileCheck className="h-6 w-6 text-orange-600" />
                        </div>
                        <div className="text-right">
                          <p className="text-3xl font-bold font-heading">23</p>
                          <p className="text-sm font-medium text-muted-foreground">Pending Verifications</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                        <span className="text-sm text-muted-foreground">Requires attention</span>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="shadow-elegant border-0 bg-background/80 backdrop-blur-sm">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="p-2 rounded-lg bg-red-100">
                          <AlertTriangle className="h-6 w-6 text-red-600" />
                        </div>
                        <div className="text-right">
                          <p className="text-3xl font-bold font-heading">5</p>
                          <p className="text-sm font-medium text-muted-foreground">Open Reports</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                        <span className="text-sm font-medium text-red-600">2 urgent</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Reports Table */}
                <Card className="shadow-elegant-lg border-0 bg-background/80 backdrop-blur-sm">
                  <CardHeader className="pb-6">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <AlertTriangle className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-2xl font-heading">User Reports</CardTitle>
                        <CardDescription className="text-lg">Review and resolve user reports</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="rounded-xl border border-border/50 overflow-hidden">
                      <Table>
                        <TableHeader>
                          <TableRow className="bg-muted/30">
                            <TableHead className="font-semibold">Reporter</TableHead>
                            <TableHead className="font-semibold">Reported User</TableHead>
                            <TableHead className="font-semibold">Reason</TableHead>
                            <TableHead className="font-semibold">Status</TableHead>
                            <TableHead className="font-semibold">Date</TableHead>
                            <TableHead className="font-semibold">Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {mockReports.map((report) => (
                            <TableRow key={report.id} className="hover:bg-muted/20 transition-colors">
                              <TableCell className="font-medium">{report.reporterName}</TableCell>
                              <TableCell className="font-medium">{report.reportedName}</TableCell>
                              <TableCell className="max-w-xs truncate">{report.reason}</TableCell>
                              <TableCell>
                                <Badge
                                  variant={
                                    report.status === "resolved"
                                      ? "default"
                                      : report.status === "dismissed"
                                        ? "secondary"
                                        : "destructive"
                                  }
                                  className="px-3 py-1"
                                >
                                  {report.status}
                                </Badge>
                              </TableCell>
                              <TableCell>{report.createdAt.toLocaleDateString()}</TableCell>
                              <TableCell>
                                {report.status === "pending" && (
                                  <div className="flex space-x-2">
                                    <Button
                                      size="sm"
                                      className="shadow-elegant"
                                      onClick={() => handleResolveReport(report.id)}
                                    >
                                      Resolve
                                    </Button>
                                    <Button size="sm" variant="outline" className="bg-background/50">
                                      Dismiss
                                    </Button>
                                  </div>
                                )}
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </main>

          <Footer />
        </div>
      </div>
    </AuthGuard>
  )
}
