"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { AuthGuard } from "@/components/auth-guard"
import { useProfile } from "@/hooks/use-profile"
import { useToast } from "@/hooks/use-toast"
import { createClient } from "@/lib/supabase-browser"
import { ArrowLeft, Send, Paperclip, MoreVertical, Flag, Calendar, MapPin, Clock } from "lucide-react"
import { mockMessages, mockGroups } from "@/lib/mock-data"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import Link from "next/link"

interface Message {
  id: string
  groupId: string
  userId: string
  content: string
  imageUrl?: string
  createdAt: Date
  user: {
    id: string
    firstName: string
    specialty: string
    avatar?: string
  }
}

interface Group {
  id: string
  theme: string
  city: string
  members: any[]
  status: string
  createdAt: Date
}

export default function ChatPage() {
  const params = useParams()
  const router = useRouter()
  const { profile } = useProfile()
  const { toast } = useToast()
  const supabase = createClient()
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const [group, setGroup] = useState<Group | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [newMessage, setNewMessage] = useState("")
  const [isLoading, setIsLoading] = useState(true)
  const [reportUserId, setReportUserId] = useState<string | null>(null)
  const [reportReason, setReportReason] = useState("")

  const groupId = params.groupId as string

  useEffect(() => {
    // Mock data loading - in real app this would come from Supabase
    const mockGroup = mockGroups.find((g) => g.id === groupId)
    if (mockGroup) {
      setGroup(mockGroup)
      setMessages(mockMessages.filter((m) => m.groupId === groupId))
    }
    setIsLoading(false)

    // Simulate Supabase Realtime connection
    const channel = supabase.channel(`group-${groupId}`)

    channel
      .on("broadcast", { event: "new_message" }, (payload) => {
        setMessages((prev) => [...prev, payload.message])
      })
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [groupId, supabase])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  const sendMessage = async () => {
    if (!newMessage.trim() || !profile) return

    const message: Message = {
      id: Date.now().toString(),
      groupId,
      userId: profile.id,
      content: newMessage,
      createdAt: new Date(),
      user: {
        id: profile.id,
        firstName: profile.first_name,
        specialty: profile.specialty || "Medicine",
        avatar: "/placeholder.svg",
      },
    }

    // Add message locally
    setMessages((prev) => [...prev, message])
    setNewMessage("")

    // Broadcast to other users (simulation)
    const channel = supabase.channel(`group-${groupId}`)
    channel.send({
      type: "broadcast",
      event: "new_message",
      message,
    })

    toast({
      title: "Message sent",
      description: "Your message has been delivered to the group.",
    })
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const handleReport = async () => {
    if (!reportReason.trim()) {
      toast({
        title: "Report reason required",
        description: "Please provide a reason for reporting this user.",
        variant: "destructive",
      })
      return
    }

    // Simulate report submission
    toast({
      title: "Report submitted",
      description: "Thank you for your report. Our team will review it shortly.",
    })

    setReportUserId(null)
    setReportReason("")
  }

  const formatMessageTime = (date: Date) => {
    return new Intl.DateTimeFormat("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(date)
  }

  if (isLoading) {
    return (
      <AuthGuard>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p>Loading chat...</p>
          </div>
        </div>
      </AuthGuard>
    )
  }

  if (!group) {
    return (
      <AuthGuard>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Group not found</h1>
            <Button asChild>
              <Link href="/dashboard">Back to Dashboard</Link>
            </Button>
          </div>
        </div>
      </AuthGuard>
    )
  }

  return (
    <AuthGuard>
      <div className="min-h-screen bg-background flex flex-col">
        {/* Header */}
        <header className="border-b bg-card p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="icon" onClick={() => router.back()}>
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <div className="flex items-center space-x-3">
                <div className="flex -space-x-2">
                  {group.members.slice(0, 3).map((member) => (
                    <Avatar key={member.id} className="border-2 border-background">
                      <AvatarImage src={member.avatar || "/placeholder.svg"} alt={member.firstName} />
                      <AvatarFallback>{member.firstName[0]}</AvatarFallback>
                    </Avatar>
                  ))}
                </div>
                <div>
                  <h1 className="font-semibold">{group.theme}</h1>
                  <p className="text-sm text-muted-foreground">
                    {group.members.length} members • {group.city}
                  </p>
                </div>
              </div>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>Group Info</DropdownMenuItem>
                <DropdownMenuItem>Mute Notifications</DropdownMenuItem>
                <DropdownMenuItem className="text-destructive">Leave Group</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Messages Area */}
        <div className="flex-1 flex overflow-hidden">
          <div className="flex-1 flex flex-col">
            {/* Pinned Poll */}
            <div className="p-4 border-b bg-muted/30">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm flex items-center space-x-2">
                    <Calendar className="h-4 w-4" />
                    <span>When to meet?</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>This Saturday evening</span>
                    <Badge variant="secondary">2 votes</Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>Next Sunday afternoon</span>
                    <Badge variant="secondary">1 vote</Badge>
                  </div>
                  <Button variant="outline" size="sm" className="w-full mt-2 bg-transparent">
                    Vote
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Messages List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => {
                const isOwnMessage = message.userId === profile?.id
                return (
                  <div key={message.id} className={`flex ${isOwnMessage ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`flex space-x-2 max-w-[70%] ${isOwnMessage ? "flex-row-reverse space-x-reverse" : ""}`}
                    >
                      {!isOwnMessage && (
                        <Avatar className="w-8 h-8">
                          <AvatarImage src={message.user.avatar || "/placeholder.svg"} alt={message.user.firstName} />
                          <AvatarFallback>{message.user.firstName[0]}</AvatarFallback>
                        </Avatar>
                      )}
                      <div className={`space-y-1 ${isOwnMessage ? "items-end" : "items-start"} flex flex-col`}>
                        {!isOwnMessage && (
                          <div className="flex items-center space-x-2">
                            <span className="text-sm font-medium">{message.user.firstName}</span>
                            <span className="text-xs text-muted-foreground">{message.user.specialty}</span>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm" className="h-auto p-0 text-xs">
                                  <MoreVertical className="h-3 w-3" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent>
                                <DropdownMenuItem onClick={() => setReportUserId(message.userId)}>
                                  <Flag className="h-4 w-4 mr-2" />
                                  Report User
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        )}
                        <div
                          className={`rounded-lg px-3 py-2 ${
                            isOwnMessage ? "bg-primary text-primary-foreground" : "bg-muted"
                          }`}
                        >
                          <p className="text-sm">{message.content}</p>
                          {message.imageUrl && (
                            <img
                              src={message.imageUrl || "/placeholder.svg"}
                              alt="Shared image"
                              className="mt-2 rounded max-w-full h-auto"
                            />
                          )}
                        </div>
                        <span className="text-xs text-muted-foreground">{formatMessageTime(message.createdAt)}</span>
                      </div>
                    </div>
                  </div>
                )
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Message Composer */}
            <div className="border-t p-4">
              <div className="flex items-end space-x-2">
                <Button variant="outline" size="icon">
                  <Paperclip className="h-4 w-4" />
                </Button>
                <div className="flex-1">
                  <Input
                    placeholder="Type a message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="resize-none"
                  />
                </div>
                <Button onClick={sendMessage} disabled={!newMessage.trim()}>
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Sidebar - Members */}
          <div className="w-64 border-l bg-muted/30 p-4 hidden lg:block">
            <h3 className="font-semibold mb-4">Group Members</h3>
            <div className="space-y-3">
              {group.members.map((member) => (
                <div key={member.id} className="flex items-center space-x-3">
                  <Avatar>
                    <AvatarImage src={member.avatar || "/placeholder.svg"} alt={member.firstName} />
                    <AvatarFallback>{member.firstName[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{member.firstName}</p>
                    <p className="text-sm text-muted-foreground truncate">{member.specialty}</p>
                  </div>
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <h4 className="font-semibold mb-3">Shared Interests</h4>
              <div className="flex flex-wrap gap-1">
                {["Food & Dining", "Travel", "Sports"].map((interest) => (
                  <Badge key={interest} variant="outline" className="text-xs">
                    {interest}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <h4 className="font-semibold mb-3">Upcoming</h4>
              <Card>
                <CardContent className="p-3">
                  <div className="flex items-center space-x-2 text-sm">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span>Restaurant TBD</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm mt-1">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>This Saturday, 7 PM</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Report User Dialog */}
        <Dialog open={!!reportUserId} onOpenChange={() => setReportUserId(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Report User</DialogTitle>
              <DialogDescription>
                Please let us know why you're reporting this user. All reports are reviewed by our team.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="reason">Reason for report</Label>
                <Textarea
                  id="reason"
                  placeholder="Please describe the issue..."
                  value={reportReason}
                  onChange={(e) => setReportReason(e.target.value)}
                />
              </div>
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setReportUserId(null)}>
                  Cancel
                </Button>
                <Button onClick={handleReport}>Submit Report</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </AuthGuard>
  )
}
