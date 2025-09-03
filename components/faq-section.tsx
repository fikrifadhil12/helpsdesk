"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Search, ChevronDown, ChevronRight, HelpCircle } from "lucide-react"

interface FAQItem {
  id: string
  question: string
  answer: string
  category: string
  tags: string[]
}

const faqData: FAQItem[] = [
  {
    id: "1",
    question: "How do I reset my password?",
    answer:
      "To reset your password, go to the login page and click 'Forgot Password'. Enter your email address and we'll send you a reset link. Follow the instructions in the email to create a new password. If you don't receive the email within 10 minutes, check your spam folder or contact support.",
    category: "Account Management",
    tags: ["password", "login", "account", "reset"],
  },
  {
    id: "2",
    question: "How can I update my billing information?",
    answer:
      "You can update your billing information by logging into your account and navigating to Settings > Billing. From there, you can update your payment method, billing address, and view your payment history. Changes take effect immediately for future billing cycles.",
    category: "Billing & Payments",
    tags: ["billing", "payment", "credit card", "invoice"],
  },
  {
    id: "3",
    question: "What are your response times for support tickets?",
    answer:
      "Our response times vary by priority level: Critical issues (within 1 hour), High priority (within 4 hours), Medium priority (within 24 hours), and Low priority (within 48 hours). We aim to resolve most issues on first contact and provide 24/7 support coverage.",
    category: "General Support",
    tags: ["response time", "support", "priority", "sla"],
  },
  {
    id: "4",
    question: "How do I cancel my subscription?",
    answer:
      "To cancel your subscription, go to Settings > Subscription in your account dashboard. Click 'Cancel Subscription' and follow the prompts. Your service will remain active until the end of your current billing period. You can also contact our support team for assistance with cancellation.",
    category: "Billing & Payments",
    tags: ["cancel", "subscription", "billing", "refund"],
  },
  {
    id: "5",
    question: "Why am I getting a 'Connection Error' message?",
    answer:
      "Connection errors can occur due to several reasons: 1) Check your internet connection, 2) Clear your browser cache and cookies, 3) Disable browser extensions temporarily, 4) Try using a different browser or incognito mode. If the issue persists, it may be a server-side problem and you should submit a support ticket.",
    category: "Technical Issues",
    tags: ["connection", "error", "browser", "troubleshooting"],
  },
  {
    id: "6",
    question: "How do I upgrade my plan?",
    answer:
      "To upgrade your plan, log into your account and go to Settings > Subscription. You'll see available upgrade options with pricing. Select your desired plan and confirm the upgrade. The change takes effect immediately and you'll be prorated for the current billing period.",
    category: "Account Management",
    tags: ["upgrade", "plan", "subscription", "pricing"],
  },
  {
    id: "7",
    question: "Can I get a refund for my purchase?",
    answer:
      "We offer refunds within 30 days of purchase for annual subscriptions and within 7 days for monthly subscriptions. To request a refund, contact our support team with your account details and reason for the refund request. Refunds are processed within 5-7 business days.",
    category: "Billing & Payments",
    tags: ["refund", "money back", "billing", "purchase"],
  },
  {
    id: "8",
    question: "How do I enable two-factor authentication?",
    answer:
      "To enable two-factor authentication (2FA): 1) Go to Settings > Security, 2) Click 'Enable 2FA', 3) Scan the QR code with your authenticator app (Google Authenticator, Authy, etc.), 4) Enter the verification code from your app, 5) Save your backup codes in a secure location. 2FA adds an extra layer of security to your account.",
    category: "Account Management",
    tags: ["2fa", "security", "authentication", "account protection"],
  },
  {
    id: "9",
    question: "What browsers do you support?",
    answer:
      "We support the latest versions of Chrome, Firefox, Safari, and Edge. For the best experience, we recommend using Chrome or Firefox. Internet Explorer is not supported. Make sure your browser has JavaScript enabled and cookies allowed for our domain.",
    category: "Technical Issues",
    tags: ["browser", "compatibility", "requirements", "javascript"],
  },
  {
    id: "10",
    question: "How do I contact support?",
    answer:
      "You can contact support in several ways: 1) Submit a ticket through our support portal, 2) Email us at support@supporthub.com, 3) Call 1-800-SUPPORT for urgent issues, 4) Use the live chat feature (available 9 AM - 6 PM EST). For fastest response, submit a ticket with detailed information about your issue.",
    category: "General Support",
    tags: ["contact", "support", "help", "assistance"],
  },
]

const categories = ["All", "Account Management", "Billing & Payments", "Technical Issues", "General Support"]

export function FAQSection() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [openItems, setOpenItems] = useState<Set<string>>(new Set())

  const filteredFAQs = faqData.filter((faq) => {
    const matchesSearch =
      searchQuery === "" ||
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))

    const matchesCategory = selectedCategory === "All" || faq.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  const toggleItem = (id: string) => {
    const newOpenItems = new Set(openItems)
    if (newOpenItems.has(id)) {
      newOpenItems.delete(id)
    } else {
      newOpenItems.add(id)
    }
    setOpenItems(newOpenItems)
  }

  return (
    <div className="space-y-6">
      {/* Search and Filter */}
      <Card className="border-gray-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5 text-blue-600" />
            Search Knowledge Base
          </CardTitle>
          <CardDescription>Search through our FAQ or browse by category</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for answers..."
              className="pl-10"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className={selectedCategory === category ? "bg-blue-600 hover:bg-blue-700" : ""}
              >
                {category}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Results Count */}
      {(searchQuery || selectedCategory !== "All") && (
        <div className="text-sm text-gray-600">
          Found {filteredFAQs.length} result{filteredFAQs.length !== 1 ? "s" : ""}
          {searchQuery && ` for "${searchQuery}"`}
          {selectedCategory !== "All" && ` in ${selectedCategory}`}
        </div>
      )}

      {/* FAQ Items */}
      <div className="space-y-4">
        {filteredFAQs.length === 0 ? (
          <Card className="border-gray-200">
            <CardContent className="text-center py-12">
              <HelpCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No results found</h3>
              <p className="text-gray-600 mb-4">Try adjusting your search terms or browse a different category.</p>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery("")
                  setSelectedCategory("All")
                }}
              >
                Clear Filters
              </Button>
            </CardContent>
          </Card>
        ) : (
          filteredFAQs.map((faq) => (
            <Card key={faq.id} className="border-gray-200">
              <Collapsible open={openItems.has(faq.id)} onOpenChange={() => toggleItem(faq.id)}>
                <CollapsibleTrigger asChild>
                  <CardHeader className="cursor-pointer hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <CardTitle className="text-left text-lg font-medium text-gray-900 mb-2">
                          {faq.question}
                        </CardTitle>
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary" className="text-xs">
                            {faq.category}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex-shrink-0">
                        {openItems.has(faq.id) ? (
                          <ChevronDown className="h-5 w-5 text-gray-500" />
                        ) : (
                          <ChevronRight className="h-5 w-5 text-gray-500" />
                        )}
                      </div>
                    </div>
                  </CardHeader>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <CardContent className="pt-0">
                    <div className="prose prose-sm max-w-none">
                      <p className="text-gray-700 leading-relaxed whitespace-pre-line">{faq.answer}</p>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-4">
                      {faq.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </CollapsibleContent>
              </Collapsible>
            </Card>
          ))
        )}
      </div>

      {/* Help Section */}
      <Card className="border-blue-200 bg-blue-50">
        <CardContent className="text-center py-8">
          <h3 className="text-lg font-medium text-blue-900 mb-2">Still need help?</h3>
          <p className="text-blue-700 mb-4">
            Can't find the answer you're looking for? Our support team is here to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild className="bg-blue-600 hover:bg-blue-700">
              <a href="/submit-ticket">Submit a Support Ticket</a>
            </Button>
            <Button variant="outline" asChild>
              <a href="mailto:support@supporthub.com">Email Support</a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
