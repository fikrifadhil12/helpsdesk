"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { MessageSquare, Send, X, Bot, User, ExternalLink, Minimize2, Maximize2 } from "lucide-react"

interface Message {
  id: string
  content: string
  sender: "user" | "bot"
  timestamp: Date
  suggestions?: string[]
  actions?: Array<{
    label: string
    action: string
    url?: string
  }>
}

const quickReplies = [
  "How do I reset my password?",
  "Check my ticket status",
  "Billing questions",
  "Technical support",
  "Contact human agent",
]

const mockAIResponses: Record<
  string,
  { content: string; suggestions?: string[]; actions?: Array<{ label: string; action: string; url?: string }> }
> = {
  password: {
    content:
      "I can help you reset your password! To reset your password:\n\n1. Go to the login page\n2. Click 'Forgot Password'\n3. Enter your email address\n4. Check your email for the reset link\n\nIf you don't receive the email within 10 minutes, please check your spam folder.",
    suggestions: ["I didn't receive the email", "How to update my email", "Account security tips"],
    actions: [{ label: "Go to Login Page", action: "navigate", url: "/login" }],
  },
  billing: {
    content:
      "I'm here to help with billing questions! I can assist with:\n\n• Updating payment methods\n• Viewing billing history\n• Understanding charges\n• Subscription changes\n• Refund requests\n\nWhat specific billing question do you have?",
    suggestions: ["Update payment method", "View my invoices", "Cancel subscription", "Request refund"],
  },
  ticket: {
    content:
      "I can help you check your ticket status! You can track your tickets in a few ways:\n\n• Use your ticket ID (e.g., TKT-123456)\n• Search by email address\n• View all your recent tickets\n\nWould you like me to help you track a specific ticket?",
    actions: [{ label: "Track Ticket", action: "navigate", url: "/track-ticket" }],
  },
  technical: {
    content:
      "I'm here to help with technical issues! Common technical problems I can help with:\n\n• Login and connection issues\n• Browser compatibility\n• Error messages\n• Performance problems\n• Feature questions\n\nWhat technical issue are you experiencing?",
    suggestions: ["Connection errors", "Browser issues", "App not loading", "Feature not working"],
  },
  human: {
    content:
      "I'd be happy to connect you with a human agent! You can reach our support team through:\n\n• Submit a support ticket (recommended)\n• Call 1-800-SUPPORT\n• Email support@supporthub.com\n\nFor fastest service, I recommend submitting a ticket with details about your issue.",
    actions: [
      { label: "Submit Ticket", action: "navigate", url: "/submit-ticket" },
      { label: "Call Support", action: "call", url: "tel:1-800-SUPPORT" },
    ],
  },
  default: {
    content:
      "I'm here to help! I can assist you with:\n\n• Account and password issues\n• Billing and subscription questions\n• Technical support\n• Tracking support tickets\n• General questions about our service\n\nWhat can I help you with today?",
    suggestions: quickReplies,
  },
}

export function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content:
        "Hi! I'm your AI support assistant. I'm here to help you with questions about your account, billing, technical issues, and more. How can I assist you today?",
      sender: "bot",
      timestamp: new Date(),
      suggestions: quickReplies,
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (isOpen && !isMinimized) {
      inputRef.current?.focus()
    }
  }, [isOpen, isMinimized])

  const getAIResponse = (
    userMessage: string,
  ): { content: string; suggestions?: string[]; actions?: Array<{ label: string; action: string; url?: string }> } => {
    const message = userMessage.toLowerCase()

    if (message.includes("password") || message.includes("reset") || message.includes("login")) {
      return mockAIResponses.password
    }
    if (
      message.includes("billing") ||
      message.includes("payment") ||
      message.includes("subscription") ||
      message.includes("refund")
    ) {
      return mockAIResponses.billing
    }
    if (message.includes("ticket") || message.includes("track") || message.includes("status")) {
      return mockAIResponses.ticket
    }
    if (
      message.includes("technical") ||
      message.includes("error") ||
      message.includes("bug") ||
      message.includes("not working")
    ) {
      return mockAIResponses.technical
    }
    if (
      message.includes("human") ||
      message.includes("agent") ||
      message.includes("person") ||
      message.includes("call")
    ) {
      return mockAIResponses.human
    }

    return mockAIResponses.default
  }

  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      content: content.trim(),
      sender: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsTyping(true)

    // Simulate AI thinking time
    await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 1000))

    const aiResponse = getAIResponse(content)
    const botMessage: Message = {
      id: (Date.now() + 1).toString(),
      content: aiResponse.content,
      sender: "bot",
      timestamp: new Date(),
      suggestions: aiResponse.suggestions,
      actions: aiResponse.actions,
    }

    setMessages((prev) => [...prev, botMessage])
    setIsTyping(false)
  }

  const handleSuggestionClick = (suggestion: string) => {
    handleSendMessage(suggestion)
  }

  const handleActionClick = (action: { label: string; action: string; url?: string }) => {
    if (action.action === "navigate" && action.url) {
      window.open(action.url, "_blank")
    } else if (action.action === "call" && action.url) {
      window.location.href = action.url
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage(inputValue)
    }
  }

  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full bg-blue-600 hover:bg-blue-700 shadow-lg z-50"
        size="icon"
      >
        <MessageSquare className="h-6 w-6" />
      </Button>
    )
  }

  return (
    <Card
      className={`fixed bottom-6 right-6 w-96 shadow-2xl z-50 transition-all duration-300 ${
        isMinimized ? "h-16" : "h-[600px]"
      }`}
    >
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 bg-blue-600 text-white rounded-t-lg">
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <Bot className="h-5 w-5" />
          AI Support Assistant
        </CardTitle>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMinimized(!isMinimized)}
            className="h-8 w-8 text-white hover:bg-blue-700"
          >
            {isMinimized ? <Maximize2 className="h-4 w-4" /> : <Minimize2 className="h-4 w-4" />}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsOpen(false)}
            className="h-8 w-8 text-white hover:bg-blue-700"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>

      {!isMinimized && (
        <CardContent className="flex flex-col h-[calc(600px-80px)] p-0">
          {/* Messages Area */}
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div key={message.id} className="space-y-2">
                  <div className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`flex items-start gap-2 max-w-[80%] ${
                        message.sender === "user" ? "flex-row-reverse" : "flex-row"
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          message.sender === "user" ? "bg-blue-600" : "bg-gray-200"
                        }`}
                      >
                        {message.sender === "user" ? (
                          <User className="h-4 w-4 text-white" />
                        ) : (
                          <Bot className="h-4 w-4 text-gray-600" />
                        )}
                      </div>
                      <div
                        className={`rounded-lg p-3 ${
                          message.sender === "user" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-900"
                        }`}
                      >
                        <p className="text-sm whitespace-pre-line">{message.content}</p>
                      </div>
                    </div>
                  </div>

                  {/* Suggestions */}
                  {message.suggestions && (
                    <div className="flex flex-wrap gap-2 ml-10">
                      {message.suggestions.map((suggestion, index) => (
                        <Button
                          key={index}
                          variant="outline"
                          size="sm"
                          onClick={() => handleSuggestionClick(suggestion)}
                          className="text-xs h-7"
                        >
                          {suggestion}
                        </Button>
                      ))}
                    </div>
                  )}

                  {/* Actions */}
                  {message.actions && (
                    <div className="flex flex-wrap gap-2 ml-10">
                      {message.actions.map((action, index) => (
                        <Button
                          key={index}
                          size="sm"
                          onClick={() => handleActionClick(action)}
                          className="text-xs h-7 bg-blue-600 hover:bg-blue-700"
                        >
                          {action.label}
                          <ExternalLink className="ml-1 h-3 w-3" />
                        </Button>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex items-start gap-2">
                    <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
                      <Bot className="h-4 w-4 text-gray-600" />
                    </div>
                    <div className="bg-gray-100 rounded-lg p-3">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div
                          className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                          style={{ animationDelay: "0.1s" }}
                        ></div>
                        <div
                          className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                          style={{ animationDelay: "0.2s" }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>

          {/* Input Area */}
          <div className="border-t p-4">
            <div className="flex gap-2">
              <Input
                ref={inputRef}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="flex-1"
                disabled={isTyping}
              />
              <Button
                onClick={() => handleSendMessage(inputValue)}
                disabled={!inputValue.trim() || isTyping}
                size="icon"
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex items-center justify-center mt-2">
              <Badge variant="secondary" className="text-xs">
                Powered by AI • Available 24/7
              </Badge>
            </div>
          </div>
        </CardContent>
      )}
    </Card>
  )
}
