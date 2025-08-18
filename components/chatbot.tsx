"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Send, Bot, User, Minimize2 } from "lucide-react"

interface Message {
  id: string
  content: string
  sender: "user" | "bot"
  timestamp: Date
}

interface ChatbotProps {
  onClose: () => void
}

export function Chatbot({ onClose }: ChatbotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content:
        "Hi! I'm HackBot, your AI assistant. I can help you with finding teams, discovering hackathons, or answering questions about our platform. How can I help you today?",
      sender: "bot",
      timestamp: new Date(),
    },
  ])
  const [inputMessage, setInputMessage] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const getBotResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase()

    // Team-related queries
    if (message.includes("team") || message.includes("join") || message.includes("member")) {
      return "I can help you find the perfect team! You can browse available teams on our Teams page, filter by skills needed, or create your own team. Would you like me to guide you to the team formation section?"
    }

    // Hackathon-related queries
    if (message.includes("hackathon") || message.includes("event") || message.includes("competition")) {
      return "Great! We have tons of exciting hackathons happening. You can explore upcoming events, filter by technology or location, and register directly. Check out our Explore page to see what's available!"
    }

    // Skills and matching
    if (message.includes("skill") || message.includes("match") || message.includes("find")) {
      return "Our smart matching algorithm connects you with teams based on your skills and interests. Make sure to complete your profile with your technical skills, and we'll recommend the best matches for you!"
    }

    // Platform features
    if (message.includes("feature") || message.includes("how") || message.includes("work")) {
      return "HackConnect offers team formation, hackathon discovery, real-time messaging, project showcasing, and mentorship programs. You can also track your progress and build your developer portfolio. What specific feature interests you most?"
    }

    // Getting started
    if (message.includes("start") || message.includes("begin") || message.includes("new")) {
      return "Welcome to HackConnect! Here's how to get started: 1) Complete your profile with skills and interests, 2) Browse hackathons on our Explore page, 3) Find or create a team, 4) Start collaborating! Need help with any of these steps?"
    }

    // Pricing and plans
    if (message.includes("price") || message.includes("cost") || message.includes("plan") || message.includes("free")) {
      return "We offer a free tier that includes joining hackathons, basic team formation, and community access. Our Pro plan ($9/month) adds priority matching, mentorship, and advanced features. Check our Services page for full details!"
    }

    // Contact and support
    if (message.includes("help") || message.includes("support") || message.includes("contact")) {
      return "I'm here to help! For technical support, you can reach our team at hello@hackconnect.dev or use our Contact page. You can also check our community forum for peer support. What specific issue can I assist with?"
    }

    // Greetings
    if (message.includes("hello") || message.includes("hi") || message.includes("hey")) {
      return "Hello! Welcome to HackConnect! I'm excited to help you on your hackathon journey. Are you looking to join a team, find hackathons, or learn more about our platform?"
    }

    // Default response
    return "That's a great question! I can help you with finding teams, discovering hackathons, understanding our features, or getting started on the platform. You can also visit our About page to learn more about HackConnect, or check out our Services for detailed information. What would you like to know more about?"
  }

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage,
      sender: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputMessage("")
    setIsTyping(true)

    // Simulate bot thinking time
    setTimeout(
      () => {
        const botResponse: Message = {
          id: (Date.now() + 1).toString(),
          content: getBotResponse(inputMessage),
          sender: "bot",
          timestamp: new Date(),
        }

        setMessages((prev) => [...prev, botResponse])
        setIsTyping(false)
      },
      1000 + Math.random() * 1000,
    ) // Random delay between 1-2 seconds
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <Card className="w-96 h-[500px] bg-gray-900 border-gray-800 shadow-2xl">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3 bg-gradient-to-r from-purple-600 to-blue-600">
        <div className="flex items-center space-x-3">
          <Avatar className="w-8 h-8">
            <AvatarImage src="/hackbot-avatar.png" />
            <AvatarFallback className="bg-white text-purple-600">
              <Bot className="w-4 h-4" />
            </AvatarFallback>
          </Avatar>
          <div>
            <CardTitle className="text-white text-sm">HackBot</CardTitle>
            <p className="text-xs text-purple-100">AI Assistant</p>
          </div>
        </div>
        <Button variant="ghost" size="sm" onClick={onClose} className="text-white hover:bg-white/20 h-8 w-8 p-0">
          <Minimize2 className="w-4 h-4" />
        </Button>
      </CardHeader>

      <CardContent className="p-0 flex flex-col h-[calc(500px-80px)]">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div key={message.id} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`flex items-start space-x-2 max-w-[80%] ${message.sender === "user" ? "flex-row-reverse space-x-reverse" : ""}`}
              >
                <Avatar className="w-6 h-6">
                  {message.sender === "bot" ? (
                    <>
                      <AvatarImage src="/hackbot-avatar.png" />
                      <AvatarFallback className="bg-purple-600 text-white">
                        <Bot className="w-3 h-3" />
                      </AvatarFallback>
                    </>
                  ) : (
                    <AvatarFallback className="bg-blue-600 text-white">
                      <User className="w-3 h-3" />
                    </AvatarFallback>
                  )}
                </Avatar>

                <div
                  className={`rounded-lg p-3 text-sm ${
                    message.sender === "user" ? "bg-blue-600 text-white" : "bg-gray-800 text-gray-100"
                  }`}
                >
                  <p className="leading-relaxed">{message.content}</p>
                  <p className={`text-xs mt-1 ${message.sender === "user" ? "text-blue-200" : "text-gray-400"}`}>
                    {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </p>
                </div>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start">
              <div className="flex items-start space-x-2">
                <Avatar className="w-6 h-6">
                  <AvatarImage src="/hackbot-avatar.png" />
                  <AvatarFallback className="bg-purple-600 text-white">
                    <Bot className="w-3 h-3" />
                  </AvatarFallback>
                </Avatar>
                <div className="bg-gray-800 rounded-lg p-3">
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

        {/* Input */}
        <div className="p-4 border-t border-gray-800">
          <div className="flex space-x-2">
            <Input
              placeholder="Ask me anything..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              className="flex-1 bg-gray-800 border-gray-700 text-white placeholder-gray-400 text-sm"
            />
            <Button
              onClick={handleSendMessage}
              disabled={!inputMessage.trim() || isTyping}
              size="sm"
              className="bg-blue-600 hover:bg-blue-700 text-white px-3"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
