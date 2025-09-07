"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AuthGuard } from "@/components/auth-guard"
import { useProfile } from "@/hooks/use-profile"
import { useToast } from "@/hooks/use-toast"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ArrowLeft, Save, Trash2, User, Bell, Shield, SettingsIcon } from "lucide-react"
import Link from "next/link"
import { mockCities, mockSpecialties, mockInterests } from "@/lib/mock-data"

export default function SettingsPage() {
  const { profile, updateProfile } = useProfile()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)

  const [formData, setFormData] = useState({
    firstName: profile?.first_name || "",
    lastName: profile?.last_name || "",
    email: profile?.email || "",
    city: profile?.city || "",
    specialty: profile?.specialty || "",
    interests: profile?.interests || [],
  })

  const [notifications, setNotifications] = useState({
    newMatches: true,
    groupMessages: true,
    meetingReminders: true,
    emailUpdates: false,
  })

  const [privacy, setPrivacy] = useState({
    showSpecialty: true,
    showCity: true,
    allowDirectMessages: true,
  })

  const handleSaveProfile = async () => {
    setIsLoading(true)
    try {
      const { error } = await updateProfile({
        first_name: formData.firstName,
        last_name: formData.lastName,
        city: formData.city,
        specialty: formData.specialty,
        interests: formData.interests,
      })

      if (error) {
        toast({
          title: "Error",
          description: "Failed to update profile. Please try again.",
          variant: "destructive",
        })
      } else {
        toast({
          title: "Profile updated",
          description: "Your profile has been successfully updated.",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleDeleteAccount = () => {
    toast({
      title: "Account deletion requested",
      description: "Please contact support to complete account deletion.",
    })
  }

  const toggleInterest = (interest: string) => {
    const currentInterests = formData.interests
    const isSelected = currentInterests.includes(interest)

    if (isSelected) {
      setFormData({
        ...formData,
        interests: currentInterests.filter((i) => i !== interest),
      })
    } else {
      setFormData({
        ...formData,
        interests: [...currentInterests, interest],
      })
    }
  }

  return (
    <AuthGuard>
      <div className="min-h-screen relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-muted/10 to-primary/5"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(120,119,198,0.05),transparent_50%)]"></div>

        <div className="relative z-10">
          <Navigation />

          <main className="container py-12">
            <div className="flex items-center space-x-6 mb-12">
              <Button
                variant="ghost"
                size="icon"
                className="h-12 w-12 bg-background/50 border border-border/50"
                asChild
              >
                <Link href="/dashboard">
                  <ArrowLeft className="h-5 w-5" />
                </Link>
              </Button>
              <div className="flex items-center space-x-4">
                <div className="p-3 rounded-2xl bg-primary/10 shadow-elegant">
                  <SettingsIcon className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h1 className="text-4xl md:text-5xl font-heading font-bold">Settings</h1>
                  <p className="text-xl text-muted-foreground">Manage your account and preferences</p>
                </div>
              </div>
            </div>

            <div className="max-w-5xl">
              <Tabs defaultValue="profile" className="space-y-8">
                <TabsList className="grid w-full grid-cols-4 h-14 bg-muted/30 shadow-elegant">
                  <TabsTrigger value="profile" className="text-base font-medium">
                    Profile
                  </TabsTrigger>
                  <TabsTrigger value="notifications" className="text-base font-medium">
                    Notifications
                  </TabsTrigger>
                  <TabsTrigger value="privacy" className="text-base font-medium">
                    Privacy
                  </TabsTrigger>
                  <TabsTrigger value="account" className="text-base font-medium">
                    Account
                  </TabsTrigger>
                </TabsList>

                {/* Profile Tab */}
                <TabsContent value="profile" className="space-y-8">
                  <Card className="shadow-elegant-lg border-0 bg-background/80 backdrop-blur-sm">
                    <CardHeader className="pb-6">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 rounded-lg bg-primary/10">
                          <User className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <CardTitle className="text-2xl font-heading">Personal Information</CardTitle>
                          <CardDescription className="text-lg">Update your basic profile information</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-3">
                          <Label htmlFor="firstName" className="text-base font-medium">
                            First Name
                          </Label>
                          <Input
                            id="firstName"
                            value={formData.firstName}
                            onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                            className="h-11 bg-background/50 border-border/50"
                          />
                        </div>
                        <div className="space-y-3">
                          <Label htmlFor="lastName" className="text-base font-medium">
                            Last Name
                          </Label>
                          <Input
                            id="lastName"
                            value={formData.lastName}
                            onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                            className="h-11 bg-background/50 border-border/50"
                          />
                        </div>
                      </div>

                      <div className="space-y-3">
                        <Label htmlFor="email" className="text-base font-medium">
                          Email
                        </Label>
                        <Input
                          id="email"
                          value={formData.email}
                          disabled
                          className="h-11 bg-muted/50 border-border/50"
                        />
                        <p className="text-sm text-muted-foreground">
                          Email cannot be changed. Contact support if needed.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-3">
                          <Label htmlFor="city" className="text-base font-medium">
                            City
                          </Label>
                          <Select
                            value={formData.city}
                            onValueChange={(value) => setFormData({ ...formData, city: value })}
                          >
                            <SelectTrigger className="h-11 bg-background/50 border-border/50">
                              <SelectValue placeholder="Select your city" />
                            </SelectTrigger>
                            <SelectContent>
                              {mockCities.map((city) => (
                                <SelectItem key={city} value={city}>
                                  {city}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-3">
                          <Label htmlFor="specialty" className="text-base font-medium">
                            Specialty
                          </Label>
                          <Select
                            value={formData.specialty}
                            onValueChange={(value) => setFormData({ ...formData, specialty: value })}
                          >
                            <SelectTrigger className="h-11 bg-background/50 border-border/50">
                              <SelectValue placeholder="Select your specialty" />
                            </SelectTrigger>
                            <SelectContent>
                              {mockSpecialties.map((specialty) => (
                                <SelectItem key={specialty} value={specialty}>
                                  {specialty}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <Label className="text-base font-medium">Interests</Label>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                          {mockInterests.map((interest) => {
                            const isSelected = formData.interests.includes(interest)
                            return (
                              <Button
                                key={interest}
                                variant={isSelected ? "default" : "outline"}
                                size="lg"
                                onClick={() => toggleInterest(interest)}
                                className="justify-start h-12 text-base font-medium bg-background/50 border-border/50"
                              >
                                {interest}
                              </Button>
                            )
                          })}
                        </div>
                      </div>

                      <Button
                        size="lg"
                        className="text-base font-medium shadow-elegant hover:shadow-elegant-lg transition-all"
                        onClick={handleSaveProfile}
                        disabled={isLoading}
                      >
                        <Save className="h-5 w-5 mr-2" />
                        Save Changes
                      </Button>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Notifications Tab */}
                <TabsContent value="notifications" className="space-y-8">
                  <Card className="shadow-elegant-lg border-0 bg-background/80 backdrop-blur-sm">
                    <CardHeader className="pb-6">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 rounded-lg bg-primary/10">
                          <Bell className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <CardTitle className="text-2xl font-heading">Notification Preferences</CardTitle>
                          <CardDescription className="text-lg">
                            Choose what notifications you want to receive
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-8">
                      <div className="flex items-center justify-between p-6 rounded-xl bg-muted/30 border border-border/50">
                        <div className="space-y-1">
                          <Label className="text-base font-medium">New Matches</Label>
                          <p className="text-sm text-muted-foreground">
                            Get notified when you're matched with a new group
                          </p>
                        </div>
                        <Switch
                          checked={notifications.newMatches}
                          onCheckedChange={(checked) => setNotifications({ ...notifications, newMatches: checked })}
                        />
                      </div>

                      <div className="flex items-center justify-between p-6 rounded-xl bg-muted/30 border border-border/50">
                        <div className="space-y-1">
                          <Label className="text-base font-medium">Group Messages</Label>
                          <p className="text-sm text-muted-foreground">Receive notifications for new group messages</p>
                        </div>
                        <Switch
                          checked={notifications.groupMessages}
                          onCheckedChange={(checked) => setNotifications({ ...notifications, groupMessages: checked })}
                        />
                      </div>

                      <div className="flex items-center justify-between p-6 rounded-xl bg-muted/30 border border-border/50">
                        <div className="space-y-1">
                          <Label className="text-base font-medium">Meeting Reminders</Label>
                          <p className="text-sm text-muted-foreground">Get reminded about upcoming group meetings</p>
                        </div>
                        <Switch
                          checked={notifications.meetingReminders}
                          onCheckedChange={(checked) =>
                            setNotifications({ ...notifications, meetingReminders: checked })
                          }
                        />
                      </div>

                      <div className="flex items-center justify-between p-6 rounded-xl bg-muted/30 border border-border/50">
                        <div className="space-y-1">
                          <Label className="text-base font-medium">Email Updates</Label>
                          <p className="text-sm text-muted-foreground">Receive weekly email summaries and updates</p>
                        </div>
                        <Switch
                          checked={notifications.emailUpdates}
                          onCheckedChange={(checked) => setNotifications({ ...notifications, emailUpdates: checked })}
                        />
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Privacy Tab */}
                <TabsContent value="privacy" className="space-y-8">
                  <Card className="shadow-elegant-lg border-0 bg-background/80 backdrop-blur-sm">
                    <CardHeader className="pb-6">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 rounded-lg bg-primary/10">
                          <Shield className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <CardTitle className="text-2xl font-heading">Privacy Settings</CardTitle>
                          <CardDescription className="text-lg">
                            Control what information is visible to other members
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-8">
                      <div className="flex items-center justify-between p-6 rounded-xl bg-muted/30 border border-border/50">
                        <div className="space-y-1">
                          <Label className="text-base font-medium">Show Specialty</Label>
                          <p className="text-sm text-muted-foreground">
                            Display your medical specialty to group members
                          </p>
                        </div>
                        <Switch
                          checked={privacy.showSpecialty}
                          onCheckedChange={(checked) => setPrivacy({ ...privacy, showSpecialty: checked })}
                        />
                      </div>

                      <div className="flex items-center justify-between p-6 rounded-xl bg-muted/30 border border-border/50">
                        <div className="space-y-1">
                          <Label className="text-base font-medium">Show City</Label>
                          <p className="text-sm text-muted-foreground">Display your city to group members</p>
                        </div>
                        <Switch
                          checked={privacy.showCity}
                          onCheckedChange={(checked) => setPrivacy({ ...privacy, showCity: checked })}
                        />
                      </div>

                      <div className="flex items-center justify-between p-6 rounded-xl bg-muted/30 border border-border/50">
                        <div className="space-y-1">
                          <Label className="text-base font-medium">Allow Direct Messages</Label>
                          <p className="text-sm text-muted-foreground">Let other members send you direct messages</p>
                        </div>
                        <Switch
                          checked={privacy.allowDirectMessages}
                          onCheckedChange={(checked) => setPrivacy({ ...privacy, allowDirectMessages: checked })}
                        />
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Account Tab */}
                <TabsContent value="account" className="space-y-8">
                  <Card className="shadow-elegant-lg border-0 bg-background/80 backdrop-blur-sm">
                    <CardHeader className="pb-6">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 rounded-lg bg-primary/10">
                          <SettingsIcon className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <CardTitle className="text-2xl font-heading">Account Management</CardTitle>
                          <CardDescription className="text-lg">Manage your account settings and data</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-8">
                      <div className="p-6 rounded-xl bg-muted/30 border border-border/50">
                        <h4 className="font-semibold text-lg mb-3">Download Your Data</h4>
                        <p className="text-muted-foreground mb-6 leading-relaxed">
                          Request a copy of all your personal data stored on BeyondRounds.
                        </p>
                        <Button variant="outline" size="lg" className="bg-background/50 border-border/50">
                          Request Data Export
                        </Button>
                      </div>

                      <div className="p-6 rounded-xl bg-red-50 border border-red-200">
                        <h4 className="font-semibold text-lg mb-3 text-red-800">Delete Account</h4>
                        <p className="text-red-700 mb-6 leading-relaxed">
                          Permanently delete your account and all associated data. This action cannot be undone.
                        </p>
                        <Button variant="destructive" size="lg" onClick={handleDeleteAccount}>
                          <Trash2 className="h-5 w-5 mr-2" />
                          Delete Account
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </main>

          <Footer />
        </div>
      </div>
    </AuthGuard>
  )
}
