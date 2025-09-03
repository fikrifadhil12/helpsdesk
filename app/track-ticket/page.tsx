import { TicketTracker } from "@/components/ticket-tracker"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Headphones, ArrowLeft, Search, Clock, MessageSquare } from "lucide-react"
import Link from "next/link"

export default function TrackTicketPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <Headphones className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">SupportHub</span>
            </div>

            <div className="hidden md:flex items-center gap-8">
              <Link href="/" className="text-gray-700 hover:text-blue-600 font-medium">
                Home
              </Link>
              <Link href="/submit-ticket" className="text-gray-700 hover:text-blue-600 font-medium">
                Submit Ticket
              </Link>
              <Link href="/track-ticket" className="text-blue-600 font-medium">
                Track Ticket
              </Link>
              <Link href="/faq" className="text-gray-700 hover:text-blue-600 font-medium">
                FAQ
              </Link>
            </div>

            <div className="flex items-center gap-4">
              <Button variant="outline" asChild>
                <Link href="/submit-ticket">Submit Ticket</Link>
              </Button>
              <Button asChild className="bg-blue-600 hover:bg-blue-700">
                <Link href="/">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Home
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-4 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="mb-8">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Track Your Support Ticket</h1>
              <p className="text-lg text-gray-600">
                Enter your ticket ID or email address to view the status and progress of your support request.
              </p>
            </div>

            <TicketTracker />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Search className="h-5 w-5 text-blue-600" />
                  How to Find Your Ticket
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-sm text-gray-600">
                  <p className="mb-2">
                    <strong>Ticket ID:</strong> Found in your confirmation email (e.g., TKT-123456)
                  </p>
                  <p className="mb-2">
                    <strong>Email:</strong> Use the same email address you used when submitting the ticket
                  </p>
                  <p>
                    <strong>Phone:</strong> Call 1-800-SUPPORT for assistance
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-green-600" />
                  Ticket Status Guide
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span>
                      <strong>Open:</strong> Ticket received and assigned
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <span>
                      <strong>In Progress:</strong> Being worked on
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                    <span>
                      <strong>Waiting:</strong> Awaiting your response
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span>
                      <strong>Resolved:</strong> Issue has been fixed
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
                    <span>
                      <strong>Closed:</strong> Ticket completed
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-purple-600" />
                  Need More Help?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="space-y-2">
                  <p>
                    Can't find your ticket?{" "}
                    <Link href="/submit-ticket" className="text-blue-600 hover:underline">
                      Submit a new one
                    </Link>
                  </p>
                  <p>
                    Have questions? Check our{" "}
                    <Link href="/faq" className="text-blue-600 hover:underline">
                      FAQ section
                    </Link>
                  </p>
                  <p>Need immediate help? Call 1-800-SUPPORT</p>
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
