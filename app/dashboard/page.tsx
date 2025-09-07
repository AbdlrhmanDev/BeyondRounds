"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AuthGuard } from "@/components/auth-guard"
import { useProfile } from "@/hooks/use-profile"
import { useToast } from "@/hooks/use-toast"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import {
  MessageCircle,
  Users,
  Calendar,
  CreditCard,
  Star,
  MapPin,
  Clock,
  Heart,
  Settings,
  LogOut,
  Sparkles,
  TrendingUp,
  Award,
} from "lucide-react"
import Link from "next/link"
import { mockUsers } from "@/lib/mock-data"

interface Group {
  id: string
  theme: string
  city: string
  members: any[]
  status: "active" | "completed" | "upcoming"
  createdAt: Date
  meetingDate?: Date
  feedbackSubmitted?: boolean
}

export default function DashboardPage() {
  const { profile, signOut } = useProfile()
  const { toast } = useToast()
  const [currentGroup, setCurrentGroup] = useState<Group | null>(null)
  const [upcomingGroups, setUpcomingGroups] = useState<Group[]>([])
  const [pastGroups, setPastGroups] = useState<Group[]>([])

  useEffect(() => {
    // Mock data - in real app this would come from Supabase
    const mockCurrentGroup: Group = {
      id: "group-1",
      theme: "Food Enthusiasts",
      city: "Berlin",
      members: mockUsers.slice(0, 3),
      status: "active",
      createdAt: new Date("2024-01-15"),
      meetingDate: new Date("2024-01-25"),
    }

    const mockUpcoming: Group[] = [
      {
        id: "group-2",
        theme: "Outdoor Adventures",
        city: "Berlin",
        members: mockUsers.slice(1, 4),
        status: "upcoming",
        createdAt: new Date("2024-01-20"),
        meetingDate: new Date("2024-02-01"),
      },
    ]

    const mockPast: Group[] = [
      {
        id: "group-3",
        theme: "Art & Culture",
        city: "Berlin",
        members: mockUsers.slice(0, 3),
        status: "completed",
        createdAt: new Date("2024-01-01"),
        meetingDate: new Date("2024-01-10"),
        feedbackSubmitted: false,
      },
    ]

    setCurrentGroup(mockCurrentGroup)
    setUpcomingGroups(mockUpcoming)
    setPastGroups(mockPast)
  }, [])

  const handleManageSubscription = () => {
    toast({
      title: "Stripe checkout coming soon",
      description: "Subscription management will be available soon.",
    })
  }

  const handleBuyOneOff = () => {
    toast({
      title: "Stripe checkout coming soon",
      description: "One-off purchase will be available soon.",
    })
  }

  const handleSignOut = async () => {
    await signOut()
    toast({
      title: "Signed out",
      description: "You have been successfully signed out.",
    })
  }

  return (
    <AuthGuard>
      <div className="min-h-screen relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-muted/10 to-primary/5"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(120,119,198,0.05),transparent_50%)]"></div>

        <div className="relative z-10">
          <Navigation />

          <main className="container py-12">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 space-y-4 md:space-y-0">
              <div>
                <div className="flex items-center space-x-3 mb-2">
                  <div className="p-2 rounded-xl bg-primary/10">
                    <Heart className="h-6 w-6 text-primary" />
                  </div>
                  <h1 className="text-4xl md:text-5xl font-heading font-bold">Welcome back, {profile?.first_name}!</h1>
                </div>
                <p className="text-xl text-muted-foreground flex items-center space-x-2">
                  <span>{profile?.specialty}</span>
                  <span className="w-1 h-1 bg-muted-foreground rounded-full"></span>
                  <span>{profile?.city}</span>
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Button variant="outline" size="lg" className="bg-background/50 border-border/50" asChild>
                  <Link href="/settings">
                    <Settings className="h-5 w-5 mr-2" />
                    Settings
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="bg-background/50 border-border/50"
                  onClick={handleSignOut}
                >
                  <LogOut className="h-5 w-5 mr-2" />
                  Sign Out
                </Button>
              </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-8">
                {/* Current Match */}
                {currentGroup && (
                  <Card className="shadow-elegant-lg border-0 bg-background/80 backdrop-blur-sm">
                    <CardHeader className="pb-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="p-3 rounded-xl bg-primary/10">
                            <Sparkles className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                            <CardTitle className="text-2xl font-heading">This Week's Match</CardTitle>
                            <CardDescription className="text-lg">{currentGroup.theme}</CardDescription>
                          </div>
                        </div>
                        <Badge variant="secondary" className="px-4 py-2 text-sm font-medium">
                          Active
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="flex items-center space-x-6 text-muted-foreground">
                        <div className="flex items-center space-x-2">
                          <MapPin className="h-5 w-5 text-primary" />
                          <span className="font-medium">{currentGroup.city}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="h-5 w-5 text-primary" />
                          <span className="font-medium">Meeting: {currentGroup.meetingDate?.toLocaleDateString()}</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {currentGroup.members.map((member) => (
                          <div
                            key={member.id}
                            className="p-4 rounded-xl bg-muted/30 border border-border/50 hover:bg-muted/50 transition-colors"
                          >
                            <div className="flex items-center space-x-3 mb-3">
                              <Avatar className="h-12 w-12">
                                <AvatarImage src={member.avatar || "/placeholder.svg"} alt={member.firstName} />
                                <AvatarFallback className="bg-primary/10 text-primary font-medium">
                                  {member.firstName[0]}
                                </AvatarFallback>
                              </Avatar>
                              <div className="flex-1 min-w-0">
                                <p className="font-semibold text-base truncate">{member.firstName}</p>
                                <p className="text-sm text-muted-foreground truncate">{member.specialty}</p>
                              </div>
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {member.interests.slice(0, 2).map((interest: string) => (
                                <Badge key={interest} variant="outline" className="text-xs px-2 py-1">
                                  {interest}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>

                      <Button
                        size="lg"
                        className="w-full text-base font-medium shadow-elegant hover:shadow-elegant-lg transition-all"
                        asChild
                      >
                        <Link href={`/chat/${currentGroup.id}`}>
                          <MessageCircle className="h-5 w-5 mr-2" />
                          Open Group Chat
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                )}

                {/* Groups Tabs */}
                <Card className="shadow-elegant-lg border-0 bg-background/80 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-2xl font-heading flex items-center space-x-3">
                      <Users className="h-6 w-6 text-primary" />
                      <span>Your Groups</span>
                    </CardTitle>
                    <CardDescription className="text-lg">
                      Manage your current and past group connections
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Tabs defaultValue="upcoming" className="w-full">
                      <TabsList className="grid w-full grid-cols-2 h-12 bg-muted/30">
                        <TabsTrigger value="upcoming" className="text-base font-medium">
                          Upcoming
                        </TabsTrigger>
                        <TabsTrigger value="past" className="text-base font-medium">
                          Past Groups
                        </TabsTrigger>
                      </TabsList>

                      <TabsContent value="upcoming" className="space-y-4 mt-6">
                        {upcomingGroups.length > 0 ? (
                          upcomingGroups.map((group) => (
                            <div
                              key={group.id}
                              className="flex items-center justify-between p-6 border border-border/50 rounded-xl bg-background/50 hover:bg-muted/30 transition-colors"
                            >
                              <div className="flex items-center space-x-4">
                                <div className="flex -space-x-3">
                                  {group.members.slice(0, 3).map((member) => (
                                    <Avatar key={member.id} className="border-2 border-background h-12 w-12">
                                      <AvatarImage src={member.avatar || "/placeholder.svg"} alt={member.firstName} />
                                      <AvatarFallback className="bg-primary/10 text-primary font-medium">
                                        {member.firstName[0]}
                                      </AvatarFallback>
                                    </Avatar>
                                  ))}
                                </div>
                                <div>
                                  <p className="font-semibold text-lg">{group.theme}</p>
                                  <p className="text-muted-foreground">
                                    {group.city} • {group.meetingDate?.toLocaleDateString()}
                                  </p>
                                </div>
                              </div>
                              <Badge variant="outline" className="px-3 py-1">
                                Upcoming
                              </Badge>
                            </div>
                          ))
                        ) : (
                          <div className="text-center py-12 text-muted-foreground">
                            <div className="p-4 rounded-2xl bg-muted/30 w-fit mx-auto mb-4">
                              <Users className="h-8 w-8" />
                            </div>
                            <p className="text-lg font-medium">No upcoming groups yet</p>
                            <p className="text-sm">Your next match will appear here</p>
                          </div>
                        )}
                      </TabsContent>

                      <TabsContent value="past" className="space-y-4 mt-6">
                        {pastGroups.length > 0 ? (
                          pastGroups.map((group) => (
                            <div
                              key={group.id}
                              className="flex items-center justify-between p-6 border border-border/50 rounded-xl bg-background/50"
                            >
                              <div className="flex items-center space-x-4">
                                <div className="flex -space-x-3">
                                  {group.members.slice(0, 3).map((member) => (
                                    <Avatar key={member.id} className="border-2 border-background h-12 w-12">
                                      <AvatarImage src={member.avatar || "/placeholder.svg"} alt={member.firstName} />
                                      <AvatarFallback className="bg-primary/10 text-primary font-medium">
                                        {member.firstName[0]}
                                      </AvatarFallback>
                                    </Avatar>
                                  ))}
                                </div>
                                <div>
                                  <p className="font-semibold text-lg">{group.theme}</p>
                                  <p className="text-muted-foreground">
                                    {group.city} • {group.meetingDate?.toLocaleDateString()}
                                  </p>
                                </div>
                              </div>
                              <div className="flex items-center space-x-3">
                                {!group.feedbackSubmitted && (
                                  <Button variant="outline" size="sm" className="bg-background/50">
                                    <Star className="h-4 w-4 mr-2" />
                                    Feedback
                                  </Button>
                                )}
                                <Badge variant="secondary" className="px-3 py-1">
                                  Completed
                                </Badge>
                              </div>
                            </div>
                          ))
                        ) : (
                          <div className="text-center py-12 text-muted-foreground">
                            <div className="p-4 rounded-2xl bg-muted/30 w-fit mx-auto mb-4">
                              <Calendar className="h-8 w-8" />
                            </div>
                            <p className="text-lg font-medium">No past groups yet</p>
                            <p className="text-sm">Your completed groups will appear here</p>
                          </div>
                        )}
                      </TabsContent>
                    </Tabs>
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Billing Card */}
                <Card className="shadow-elegant border-0 bg-background/80 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <CreditCard className="h-5 w-5 text-primary" />
                      </div>
                      <span className="text-xl font-heading">Billing</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                      <span className="font-medium">Status:</span>
                      <Badge variant="secondary" className="bg-green-100 text-green-800 border-green-200">
                        Active
                      </Badge>
                    </div>
                    <div className="space-y-3">
                      <Button
                        variant="outline"
                        className="w-full bg-background/50 border-border/50 h-11 text-base font-medium"
                        onClick={handleManageSubscription}
                      >
                        Manage Subscription
                      </Button>
                      <Button
                        variant="outline"
                        className="w-full bg-background/50 border-border/50 h-11 text-base font-medium"
                        onClick={handleBuyOneOff}
                      >
                        Buy One-Off Match
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Quick Stats */}
                <Card className="shadow-elegant border-0 bg-background/80 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <TrendingUp className="h-5 w-5 text-primary" />
                      </div>
                      <span className="text-xl font-heading">Your Stats</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                      <span className="font-medium">Groups Joined:</span>
                      <span className="text-xl font-bold text-primary">3</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                      <span className="font-medium">Connections Made:</span>
                      <span className="text-xl font-bold text-primary">8</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                      <span className="font-medium">This Month:</span>
                      <span className="text-xl font-bold text-primary">2</span>
                    </div>
                  </CardContent>
                </Card>

                {/* Next Steps */}
                <Card className="shadow-elegant border-0 bg-background/80 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Award className="h-5 w-5 text-primary" />
                      </div>
                      <span className="text-xl font-heading">Next Steps</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3 p-3 rounded-lg bg-muted/30">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                        <span className="font-medium">Join your group chat</span>
                      </div>
                      <div className="flex items-center space-x-3 p-3 rounded-lg bg-muted/30">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                        <span className="font-medium">Plan your meetup</span>
                      </div>
                      <div className="flex items-center space-x-3 p-3 rounded-lg bg-muted/30">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                        <span className="font-medium">Complete feedback after meeting</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </main>

          <Footer />
        </div>
      </div>
    </AuthGuard>
  )
}
