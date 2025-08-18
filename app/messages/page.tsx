"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Search,
  Send,
  MoreVertical,
  Phone,
  Video,
  Info,
  Home,
  Users,
  MessageCircle,
  User,
  Plus,
  Mail,
  Zap,
  Bell,
  Compass,
} from "lucide-react"
import Link from "next/link"
import { HamburgerMenu } from "@/components/hamburger-menu"
import { CallModal } from "@/components/call-modal"

interface Message {
  id: string
  sender_id: string
  sender_name: string
  sender_avatar?: string
  content: string
  timestamp: string
  type: "text" | "image" | "file"
}

interface Conversation {
  id: string
  name: string
  type: "direct" | "team" | "hackathon"
  avatar_url?: string
  last_message?: string
  last_message_time?: string
  unread_count: number
  participants: {
    id: string
    name: string
    avatar_url?: string
    status: "online" | "offline" | "away"
  }[]
}

export default function MessagesPage() {
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [newMessage, setNewMessage] = useState("")
  const [searchTerm, setSearchTerm] = useState("")
  const [loading, setLoading] = useState(true)
  const [callModal, setCallModal] = useState<{
    isOpen: boolean
    callType: "audio" | "video"
    participant: { id: string; name: string; avatar_url?: string }
    isIncoming: boolean
    callId?: string
  }>({
    isOpen: false,
    callType: "audio",
    participant: { id: "", name: "", avatar_url: "" },
    isIncoming: false,
  })
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Demo data
  const demoConversations: Conversation[] = [
    {
      id: "1",
      name: "AI Innovators Team",
      type: "team",
      avatar_url: "/team-collaboration.png",
      last_message: "Great work on the ML model! Ready for tomorrow's presentation?",
      last_message_time: "2024-02-15T14:30:00Z",
      unread_count: 3,
      participants: [
        { id: "1", name: "Sarah Chen", avatar_url: "/placeholder.svg?height=32&width=32", status: "online" },
        { id: "2", name: "Mike Johnson", avatar_url: "/placeholder.svg?height=32&width=32", status: "online" },
        { id: "3", name: "Lisa Wang", avatar_url: "/placeholder.svg?height=32&width=32", status: "away" },
      ],
    },
    {
      id: "2",
      name: "Alex Rodriguez",
      type: "direct",
      avatar_url: "/placeholder.svg?height=40&width=40",
      last_message: "Hey! Want to collaborate on the blockchain hackathon?",
      last_message_time: "2024-02-15T12:15:00Z",
      unread_count: 1,
      participants: [
        { id: "4", name: "Alex Rodriguez", avatar_url: "/placeholder.svg?height=32&width=32", status: "online" },
      ],
    },
    {
      id: "3",
      name: "Green Tech Hackathon",
      type: "hackathon",
      avatar_url: "/placeholder.svg?height=40&width=40",
      last_message: "Welcome to the Green Tech Sustainability Hack! Check out the resources.",
      last_message_time: "2024-02-15T10:00:00Z",
      unread_count: 0,
      participants: [
        { id: "5", name: "Event Organizer", avatar_url: "/placeholder.svg?height=32&width=32", status: "online" },
      ],
    },
    {
      id: "4",
      name: "Maya Patel",
      type: "direct",
      avatar_url: "/placeholder.svg?height=40&width=40",
      last_message: "Thanks for the feedback on our EcoTrack app!",
      last_message_time: "2024-02-14T18:45:00Z",
      unread_count: 0,
      participants: [
        { id: "6", name: "Maya Patel", avatar_url: "/placeholder.svg?height=32&width=32", status: "offline" },
      ],
    },
  ]

  const demoMessages: { [key: string]: Message[] } = {
    "1": [
      {
        id: "1",
        sender_id: "1",
        sender_name: "Sarah Chen",
        sender_avatar: "/placeholder.svg?height=32&width=32",
        content: "Hey team! I've finished the initial model training. The accuracy is looking promising at 94%!",
        timestamp: "2024-02-15T10:00:00Z",
        type: "text",
      },
      {
        id: "2",
        sender_id: "2",
        sender_name: "Mike Johnson",
        sender_avatar: "/placeholder.svg?height=32&width=32",
        content:
          "That's amazing! I've been working on the data preprocessing pipeline. Should have it ready by tonight.",
        timestamp: "2024-02-15T10:15:00Z",
        type: "text",
      },
      {
        id: "3",
        sender_id: "3",
        sender_name: "Lisa Wang",
        sender_avatar: "/placeholder.svg?height=32&width=32",
        content:
          "Perfect timing! I've created the visualization dashboard. We can integrate everything tomorrow morning.",
        timestamp: "2024-02-15T11:30:00Z",
        type: "text",
      },
      {
        id: "4",
        sender_id: "1",
        sender_name: "Sarah Chen",
        sender_avatar: "/placeholder.svg?height=32&width=32",
        content: "Great work on the ML model! Ready for tomorrow's presentation?",
        timestamp: "2024-02-15T14:30:00Z",
        type: "text",
      },
    ],
    "2": [
      {
        id: "5",
        sender_id: "4",
        sender_name: "Alex Rodriguez",
        sender_avatar: "/placeholder.svg?height=32&width=32",
        content:
          "Hey! I saw your profile and noticed you have great blockchain experience. Want to collaborate on the upcoming blockchain hackathon?",
        timestamp: "2024-02-15T12:00:00Z",
        type: "text",
      },
      {
        id: "6",
        sender_id: "4",
        sender_name: "Alex Rodriguez",
        sender_avatar: "/placeholder.svg?height=32&width=32",
        content: "Hey! Want to collaborate on the blockchain hackathon?",
        timestamp: "2024-02-15T12:15:00Z",
        type: "text",
      },
    ],
  }

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setConversations(demoConversations)
      setLoading(false)
    }, 1000)
  }, [])

  useEffect(() => {
    if (selectedConversation) {
      setMessages(demoMessages[selectedConversation.id] || [])
    }
  }, [selectedConversation])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedConversation) return

    const message: Message = {
      id: Date.now().toString(),
      sender_id: "current_user",
      sender_name: "You",
      content: newMessage,
      timestamp: new Date().toISOString(),
      type: "text",
    }

    setMessages([...messages, message])
    setNewMessage("")
  }

  const handleCall = async (callType: "audio" | "video") => {
    if (!selectedConversation) {
      console.log("No conversation selected")
      return
    }

    console.log(`Initiating ${callType} call`)

    // Get the participant to call
    const participant =
      selectedConversation.type === "direct"
        ? selectedConversation.participants[0]
        : selectedConversation.participants[0]

    console.log("Calling participant:", participant)

    try {
      // Create call record
      const response = await fetch("/api/calls", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          caller_id: "current_user_id",
          receiver_id: participant.id,
          call_type: callType,
          team_id: selectedConversation.type === "team" ? selectedConversation.id : null,
          status: "initiated",
        }),
      })

      let callId = "demo_call_id"
      if (response.ok) {
        const callData = await response.json()
        callId = callData.id
        console.log("Call created:", callData)
      }

      // Open call modal
      setCallModal({
        isOpen: true,
        callType,
        participant: {
          id: participant.id,
          name: participant.name,
          avatar_url: participant.avatar_url,
        },
        isIncoming: false,
        callId,
      })

      console.log("Call modal opened")
    } catch (error) {
      console.error("Failed to initiate call:", error)
      // Still show the call modal even if API fails
      setCallModal({
        isOpen: true,
        callType,
        participant: {
          id: participant.id,
          name: participant.name,
          avatar_url: participant.avatar_url,
        },
        isIncoming: false,
      })
    }
  }

  const handleCallEnd = () => {
    console.log("Call ended")
    setCallModal((prev) => ({ ...prev, isOpen: false }))
  }

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60)

    if (diffInHours < 24) {
      return date.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      })
    } else {
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      })
    }
  }

  const getConversationIcon = (type: string) => {
    switch (type) {
      case "team":
        return "👥"
      case "hackathon":
        return "🏆"
      default:
        return ""
    }
  }

  const filteredConversations = conversations.filter(
    (conv) =>
      conv.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      conv.last_message?.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400 mx-auto mb-4"></div>
          <p>Loading messages...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="flex justify-between items-center p-6 md:px-12 bg-gray-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <HamburgerMenu />
          <Link
            href="/"
            className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
          >
            HackConnect
          </Link>
        </div>
        <div className="flex gap-6">
          <Link href="/" className="text-gray-300 hover:text-blue-400 flex items-center gap-2 transition-colors">
            <Home className="w-4 h-4" />
            Home
          </Link>
          <Link
            href="/hackathons"
            className="text-gray-300 hover:text-blue-400 flex items-center gap-2 transition-colors"
          >
            <Compass className="w-4 h-4" />
            Explore
          </Link>
          <Link href="/teams" className="text-gray-300 hover:text-blue-400 flex items-center gap-2 transition-colors">
            <Users className="w-4 h-4" />
            Teams
          </Link>
          <Link href="/messages" className="text-blue-400 font-medium flex items-center gap-2">
            <MessageCircle className="w-4 h-4" />
            Messages
          </Link>
          <Link href="/profile" className="text-gray-300 hover:text-blue-400 flex items-center gap-2 transition-colors">
            <User className="w-4 h-4" />
            Profile
          </Link>
        </div>
      </nav>

      <div className="flex h-[calc(100vh-80px)]">
        {/* Conversations Sidebar */}
        <div className="w-80 bg-gray-900/50 border-r border-gray-800 flex flex-col">
          {/* Search */}
          <div className="p-4 border-b border-gray-800">
            <div className="flex items-center gap-3 mb-4">
              <MessageCircle className="w-6 h-6 text-green-400" />
              <h2 className="font-semibold text-lg">Messages</h2>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search conversations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-gray-800/50 border-gray-700 text-white placeholder-gray-400 focus:border-green-500"
              />
            </div>
          </div>

          {/* Conversations List */}
          {filteredConversations.length > 0 ? (
            <div className="flex-1 overflow-y-auto">
              {filteredConversations.map((conversation) => (
                <div
                  key={conversation.id}
                  onClick={() => setSelectedConversation(conversation)}
                  className={`p-4 border-b border-gray-800 cursor-pointer hover:bg-gray-800 transition-colors ${
                    selectedConversation?.id === conversation.id ? "bg-gray-800" : ""
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <Avatar className="w-12 h-12">
                        <AvatarImage src={conversation.avatar_url || "/placeholder.svg"} />
                        <AvatarFallback>{conversation.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      {conversation.type !== "direct" && (
                        <div className="absolute -bottom-1 -right-1 text-xs">
                          {getConversationIcon(conversation.type)}
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h3 className="font-medium text-white truncate">{conversation.name}</h3>
                        {conversation.last_message_time && (
                          <span className="text-xs text-gray-400">{formatTime(conversation.last_message_time)}</span>
                        )}
                      </div>
                      <p className="text-sm text-gray-400 truncate">{conversation.last_message}</p>
                      <div className="flex items-center justify-between mt-1">
                        <div className="flex items-center gap-1">
                          {conversation.participants.slice(0, 3).map((participant) => (
                            <div
                              key={participant.id}
                              className={`w-2 h-2 rounded-full ${
                                participant.status === "online"
                                  ? "bg-green-400"
                                  : participant.status === "away"
                                    ? "bg-yellow-400"
                                    : "bg-gray-400"
                              }`}
                            />
                          ))}
                        </div>
                        {conversation.unread_count > 0 && (
                          <Badge className="bg-blue-600 text-white text-xs px-2 py-1">
                            {conversation.unread_count}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center p-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-8 h-8 text-gray-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-gray-300">No conversations yet</h3>
                <p className="text-gray-500 text-sm mb-4">
                  Start messaging when you join teams or connect with other developers
                </p>
                <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  Start Chat
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {selectedConversation ? (
            <>
              {/* Chat Header */}
              <div className="p-4 bg-gray-900 border-b border-gray-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="w-10 h-10">
                    <AvatarImage src={selectedConversation.avatar_url || "/placeholder.svg"} />
                    <AvatarFallback>{selectedConversation.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h2 className="font-semibold text-white">{selectedConversation.name}</h2>
                    <p className="text-sm text-gray-400">
                      {selectedConversation.participants.length} participant
                      {selectedConversation.participants.length !== 1 ? "s" : ""}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="ghost"
                    className="text-gray-400 hover:text-white hover:bg-green-600 transition-all duration-200"
                    onClick={() => handleCall("audio")}
                    title="Audio Call"
                  >
                    <Phone className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="text-gray-400 hover:text-white hover:bg-blue-600 transition-all duration-200"
                    onClick={() => handleCall("video")}
                    title="Video Call"
                  >
                    <Video className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white">
                    <Info className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white">
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex gap-3 ${message.sender_id === "current_user" ? "justify-end" : ""}`}
                  >
                    {message.sender_id !== "current_user" && (
                      <Avatar className="w-8 h-8">
                        <AvatarImage src={message.sender_avatar || "/placeholder.svg"} />
                        <AvatarFallback>{message.sender_name.charAt(0)}</AvatarFallback>
                      </Avatar>
                    )}
                    <div
                      className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                        message.sender_id === "current_user" ? "bg-blue-600 text-white" : "bg-gray-800 text-white"
                      }`}
                    >
                      {message.sender_id !== "current_user" && (
                        <p className="text-xs text-gray-400 mb-1">{message.sender_name}</p>
                      )}
                      <p className="text-sm">{message.content}</p>
                      <p className="text-xs text-gray-300 mt-1">{formatTime(message.timestamp)}</p>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Message Input */}
              <div className="p-4 bg-gray-900 border-t border-gray-800">
                <div className="flex gap-2">
                  <Input
                    placeholder="Type a message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                    className="flex-1 bg-gray-800/50 border-gray-700 text-white placeholder-gray-400 focus:border-green-500"
                  />
                  <Button onClick={handleSendMessage} className="bg-blue-600 hover:bg-blue-700 text-white">
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center max-w-md">
                <div className="w-24 h-24 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6">
                  <MessageCircle className="w-12 h-12 text-gray-600" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-300">Your Messages Await</h3>
                <p className="text-gray-500 mb-8 leading-relaxed">
                  Connect with your team members, share ideas, and collaborate in real-time. Your conversations will
                  appear here once you start messaging.
                </p>

                <div className="space-y-4">
                  <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
                    <Zap className="w-4 h-4" />
                    <span>Real-time messaging</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
                    <Users className="w-4 h-4" />
                    <span>Team group chats</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
                    <Bell className="w-4 h-4" />
                    <span>Smart notifications</span>
                  </div>
                </div>

                <div className="mt-8 flex gap-4 justify-center">
                  <Link href="/teams">
                    <Button className="bg-green-600 hover:bg-green-700 text-white">
                      <Users className="w-4 h-4 mr-2" />
                      Join a Team
                    </Button>
                  </Link>
                  <Button variant="outline" className="bg-gray-800/50 border-gray-600 text-gray-200 hover:bg-gray-700">
                    <Plus className="w-4 h-4 mr-2" />
                    Start New Chat
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Call Modal */}
      <CallModal
        isOpen={callModal.isOpen}
        onClose={handleCallEnd}
        callType={callModal.callType}
        participant={{
          name: callModal.participant.name,
          avatar: callModal.participant.avatar_url,
        }}
        callId={callModal.callId}
      />
    </div>
  )
}
