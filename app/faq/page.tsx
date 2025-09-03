import { FAQSection } from "@/components/faq-section"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Headphones, ArrowLeft, BookOpen, MessageSquare, Phone } from "lucide-react"
import Link from "next/link"

export default function FAQPage() {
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
              <Link href="/track-ticket" className="text-gray-700 hover:text-blue-600 font-medium">
                Track Ticket
              </Link>
              <Link href="/faq" className="text-blue-600 font-medium">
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
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h1>
              <p className="text-lg text-gray-600">
                Find quick answers to common questions. Can't find what you're looking for? Submit a support ticket.
              </p>
            </div>

            <FAQSection />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-blue-600" />
                  Quick Links
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link href="#getting-started" className="block text-sm text-blue-600 hover:underline">
                  Getting Started Guide
                </Link>
                <Link href="#account-setup" className="block text-sm text-blue-600 hover:underline">
                  Account Setup
                </Link>
                <Link href="#billing-info" className="block text-sm text-blue-600 hover:underline">
                  Billing Information
                </Link>
                <Link href="#technical-support" className="block text-sm text-blue-600 hover:underline">
                  Technical Support
                </Link>
                <Link href="#troubleshooting" className="block text-sm text-blue-600 hover:underline">
                  Troubleshooting Guide
                </Link>
              </CardContent>
            </Card>

            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-green-600" />
                  Still Need Help?
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-gray-600">Can't find the answer you're looking for?</p>
                <div className="space-y-2">
                  <Button asChild className="w-full bg-blue-600 hover:bg-blue-700">
                    <Link href="/submit-ticket">Submit a Ticket</Link>
                  </Button>
                  <Button variant="outline" asChild className="w-full bg-transparent">
                    <Link href="/track-ticket">Track Existing Ticket</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Phone className="h-5 w-5 text-purple-600" />
                  Contact Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-gray-600">
                <p>
                  <strong>Phone:</strong> 1-800-SUPPORT
                </p>
                <p>
                  <strong>Email:</strong> support@supporthub.com
                </p>
                <p>
                  <strong>Hours:</strong> 24/7 Support Available
                </p>
                <p>
                  <strong>Response Time:</strong> Within 2 hours
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
