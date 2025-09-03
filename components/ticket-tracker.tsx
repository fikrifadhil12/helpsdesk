"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Separator } from "@/components/ui/separator"
import { Search, Clock, User, MessageSquare, FileText, Send, AlertCircle } from "lucide-react"

interface TicketData {
  id: string
  subject: string
  status: "open" | "in-progress" | "waiting" | "resolved" | "closed"
  priority: "low" | "medium" | "high" | "critical"
  category: string
  created: string
  updated: string
  assignedTo: string
  description: string
  timeline: Array<{
    timestamp: string
    action: string
    author: string
    message?: string
  }>
}

// Mock ticket data
const mockTickets: Record<string, TicketData> = {
  "TKT-123456": {
    id: "TKT-123456",
    subject: "Login issues with mobile app",
    status: "in-progress",
    priority: "high",
    category: "Technical Issue",
    created: "2024-01-15 09:30 AM",
    updated: "2024-01-15 02:15 PM",
    assignedTo: "Sarah Johnson",
    description:
      'Unable to log into the mobile application. Getting error message "Invalid credentials" even with correct username and password.',
    timeline: [
      {
        timestamp: "2024-01-15 09:30 AM",
        action: "Ticket Created",
        author: "John Doe",
        message:
          'Unable to log into the mobile application. Getting error message "Invalid credentials" even with correct username and password.',
      },
      {
        timestamp: "2024-01-15 10:45 AM",
        action: "Ticket Assigned",
        author: "System",
        message: "Ticket assigned to Sarah Johnson",
      },
      {
        timestamp: "2024-01-15 11:30 AM",
        action: "Status Updated",
        author: "Sarah Johnson",
        message: "Started investigating the login issue. Checking server logs and authentication system.",
      },
      {
        timestamp: "2024-01-15 02:15 PM",
        action: "Comment Added",
        author: "Sarah Johnson",
        message:
          "Found the issue - there was a temporary server configuration problem. We've deployed a fix and are testing it now. Please try logging in again and let us know if you still experience issues.",
      },
    ],
  },
  "TKT-789012": {
    id: "TKT-789012",
    subject: "Billing inquiry about recent charge",
    status: "waiting",
    priority: "medium",
    category: "Billing & Payments",
    created: "2024-01-14 02:20 PM",
    updated: "2024-01-14 04:45 PM",
    assignedTo: "Mike Chen",
    description: "I see a charge on my account that I don't recognize. Can you help me understand what this is for?",
    timeline: [
      {
        timestamp: "2024-01-14 02:20 PM",
        action: "Ticket Created",
        author: "Jane Smith",
        message: "I see a charge on my account that I don't recognize. Can you help me understand what this is for?",
      },
      {
        timestamp: "2024-01-14 03:15 PM",
        action: "Ticket Assigned",
        author: "System",
        message: "Ticket assigned to Mike Chen",
      },
      {
        timestamp: "2024-01-14 04:45 PM",
        action: "Response Sent",
        author: "Mike Chen",
        message:
          "I've reviewed your account and the charge appears to be for your premium subscription upgrade on January 10th. Could you please confirm if you made this upgrade? I've also sent detailed billing information to your email.",
      },
    ],
  },
}

const statusColors = {
  open: "bg-blue-100 text-blue-800 border-blue-200",
  "in-progress": "bg-yellow-100 text-yellow-800 border-yellow-200",
  waiting: "bg-purple-100 text-purple-800 border-purple-200",
  resolved: "bg-green-100 text-green-800 border-green-200",
  closed: "bg-gray-100 text-gray-800 border-gray-200",
}

const priorityColors = {
  low: "bg-green-100 text-green-800 border-green-200",
  medium: "bg-yellow-100 text-yellow-800 border-yellow-200",
  high: "bg-orange-100 text-orange-800 border-orange-200",
  critical: "bg-red-100 text-red-800 border-red-200",
}

export function TicketTracker() {
  const [searchQuery, setSearchQuery] = useState("")
  const [searchType, setSearchType] = useState<"id" | "email">("id")
  const [currentTicket, setCurrentTicket] = useState<TicketData | null>(null)
  const [isSearching, setIsSearching] = useState(false)
  const [searchError, setSearchError] = useState("")
  const [newComment, setNewComment] = useState("")

  const handleSearch = async () => {
    setIsSearching(true)
    setSearchError("")
    setCurrentTicket(null)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    if (searchType === "id") {
      const ticket = mockTickets[searchQuery.toUpperCase()]
      if (ticket) {
        setCurrentTicket(ticket)
      } else {
        setSearchError("Ticket not found. Please check your ticket ID and try again.")
      }
    } else {
      // For email search, return the first mock ticket
      const tickets = Object.values(mockTickets)
      if (searchQuery.includes("@")) {
        setCurrentTicket(tickets[0])
      } else {
        setSearchError("No tickets found for this email address.")
      }
    }

    setIsSearching(false)
  }

  const handleAddComment = () => {
    if (!newComment.trim() || !currentTicket) return

    const updatedTicket = {
      ...currentTicket,
      timeline: [
        ...currentTicket.timeline,
        {
          timestamp: new Date().toLocaleString(),
          action: "Comment Added",
          author: "You",
          message: newComment,
        },
      ],
    }

    setCurrentTicket(updatedTicket)
    setNewComment("")
  }

  return (
    <div className="space-y-6">
      {/* Search Form */}
      <Card className="border-gray-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5 text-blue-600" />
            Find Your Ticket
          </CardTitle>
          <CardDescription>Search by ticket ID (e.g., TKT-123456) or email address</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex gap-4">
              <Button
                variant={searchType === "id" ? "default" : "outline"}
                onClick={() => setSearchType("id")}
                className="flex-1"
              >
                Ticket ID
              </Button>
              <Button
                variant={searchType === "email" ? "default" : "outline"}
                onClick={() => setSearchType("email")}
                className="flex-1"
              >
                Email Address
              </Button>
            </div>

            <div className="space-y-2">
              <Label htmlFor="search">{searchType === "id" ? "Ticket ID" : "Email Address"}</Label>
              <div className="flex gap-2">
                <Input
                  id="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={searchType === "id" ? "Enter ticket ID (e.g., TKT-123456)" : "Enter your email address"}
                  onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                />
                <Button
                  onClick={handleSearch}
                  disabled={!searchQuery.trim() || isSearching}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  {isSearching ? "Searching..." : "Search"}
                </Button>
              </div>
            </div>

            {searchError && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{searchError}</AlertDescription>
              </Alert>
            )}

            {searchType === "id" && (
              <div className="text-sm text-gray-600">
                <p>
                  <strong>Try these sample ticket IDs:</strong>
                </p>
                <div className="flex gap-2 mt-1">
                  <Button
                    variant="link"
                    size="sm"
                    onClick={() => setSearchQuery("TKT-123456")}
                    className="h-auto p-0 text-blue-600"
                  >
                    TKT-123456
                  </Button>
                  <Button
                    variant="link"
                    size="sm"
                    onClick={() => setSearchQuery("TKT-789012")}
                    className="h-auto p-0 text-blue-600"
                  >
                    TKT-789012
                  </Button>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Ticket Details */}
      {currentTicket && (
        <div className="space-y-6">
          <Card className="border-gray-200">
            <CardHeader>
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <CardTitle className="text-2xl">{currentTicket.subject}</CardTitle>
                  <CardDescription className="text-base">Ticket ID: {currentTicket.id}</CardDescription>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge className={statusColors[currentTicket.status]}>
                    {currentTicket.status.replace("-", " ").toUpperCase()}
                  </Badge>
                  <Badge className={priorityColors[currentTicket.priority]}>
                    {currentTicket.priority.toUpperCase()} PRIORITY
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-gray-500" />
                    <span className="text-sm font-medium">Category:</span>
                    <span className="text-sm text-gray-600">{currentTicket.category}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4 text-gray-500" />
                    <span className="text-sm font-medium">Assigned to:</span>
                    <span className="text-sm text-gray-600">{currentTicket.assignedTo}</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-gray-500" />
                    <span className="text-sm font-medium">Created:</span>
                    <span className="text-sm text-gray-600">{currentTicket.created}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-gray-500" />
                    <span className="text-sm font-medium">Last updated:</span>
                    <span className="text-sm text-gray-600">{currentTicket.updated}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Timeline */}
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-blue-600" />
                Ticket Timeline
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {currentTicket.timeline.map((event, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      {index < currentTicket.timeline.length - 1 && <div className="w-px h-16 bg-gray-200 mt-2"></div>}
                    </div>
                    <div className="flex-1 pb-4">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-sm">{event.action}</span>
                        <span className="text-xs text-gray-500">by {event.author}</span>
                      </div>
                      <div className="text-xs text-gray-500 mb-2">{event.timestamp}</div>
                      {event.message && (
                        <div className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">{event.message}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <Separator className="my-6" />

              {/* Add Comment */}
              <div className="space-y-4">
                <Label htmlFor="comment">Add a comment</Label>
                <Textarea
                  id="comment"
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Add additional information or ask a question..."
                  rows={3}
                />
                <Button
                  onClick={handleAddComment}
                  disabled={!newComment.trim()}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <Send className="mr-2 h-4 w-4" />
                  Add Comment
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
