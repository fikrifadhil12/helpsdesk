import { TicketSubmissionForm } from "@/components/ticket-submission-form"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Headphones, ArrowLeft, MessageSquare, Clock, Shield } from "lucide-react"
import Link from "next/link"

export default function SubmitTicketPage() {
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
              <Link href="/submit-ticket" className="text-blue-600 font-medium">
                Submit Ticket
              </Link>
              <Link href="/track-ticket" className="text-gray-700 hover:text-blue-600 font-medium">
                Track Ticket
              </Link>
              <Link href="/faq" className="text-gray-700 hover:text-blue-600 font-medium">
                FAQ
              </Link>
            </div>

            <div className="flex items-center gap-4">
              <Button variant="outline" asChild>
                <Link href="/track-ticket">Track Ticket</Link>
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
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Form */}
          <div className="lg:col-span-2">
            <div className="mb-8">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Submit a Support Ticket</h1>
              <p className="text-lg text-gray-600">
                Describe your issue in detail and our support team will get back to you as soon as possible.
              </p>
            </div>

            <TicketSubmissionForm />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-blue-600" />
                  Response Times
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm font-medium text-red-600">Critical</span>
                  <span className="text-sm text-gray-600">Within 1 hour</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium text-orange-600">High</span>
                  <span className="text-sm text-gray-600">Within 4 hours</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium text-yellow-600">Medium</span>
                  <span className="text-sm text-gray-600">Within 24 hours</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium text-green-600">Low</span>
                  <span className="text-sm text-gray-600">Within 48 hours</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-green-600" />
                  Before You Submit
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="space-y-2">
                  <p>
                    • Check our{" "}
                    <Link href="/faq" className="text-blue-600 hover:underline">
                      FAQ section
                    </Link>{" "}
                    for quick answers
                  </p>
                  <p>• Provide detailed steps to reproduce the issue</p>
                  <p>• Include relevant screenshots or files</p>
                  <p>• Mention your operating system and browser</p>
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-purple-600" />
                  Privacy & Security
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Your information is secure and will only be used to resolve your support request. We never share
                  personal data with third parties.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
