"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { HamburgerMenu } from "@/components/hamburger-menu"
import {
  CalendarIcon,
  Clock,
  MapPin,
  Trophy,
  ChevronLeft,
  ChevronRight,
  Plus,
  Filter,
  Search,
  Bell,
  ExternalLink,
} from "lucide-react"

const events = [
  {
    id: 1,
    title: "AI Innovation Hackathon",
    date: "2024-01-15",
    time: "09:00 AM",
    duration: "48 hours",
    location: "Tech Hub, San Francisco",
    type: "hackathon",
    participants: 250,
    prize: "$50,000",
    status: "registered",
    color: "bg-blue-500",
  },
  {
    id: 2,
    title: "Team Standup Meeting",
    date: "2024-01-16",
    time: "10:00 AM",
    duration: "30 minutes",
    location: "Virtual",
    type: "meeting",
    participants: 6,
    status: "upcoming",
    color: "bg-green-500",
  },
  {
    id: 3,
    title: "Blockchain Summit 2024",
    date: "2024-01-20",
    time: "08:00 AM",
    duration: "3 days",
    location: "Convention Center, NYC",
    type: "conference",
    participants: 1000,
    status: "interested",
    color: "bg-purple-500",
  },
  {
    id: 4,
    title: "Code Review Session",
    date: "2024-01-18",
    time: "02:00 PM",
    duration: "2 hours",
    location: "Office",
    type: "workshop",
    participants: 12,
    status: "confirmed",
    color: "bg-orange-500",
  },
  {
    id: 5,
    title: "Mobile App Challenge",
    date: "2024-01-25",
    time: "12:00 PM",
    duration: "72 hours",
    location: "Innovation Lab, Austin",
    type: "hackathon",
    participants: 180,
    prize: "$25,000",
    status: "deadline-soon",
    color: "bg-red-500",
  },
]

export default function CalendarPage() {
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [viewMode, setViewMode] = useState<"month" | "week" | "day">("month")
  const [filterType, setFilterType] = useState<string>("all")

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
  }

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ]

  const filteredEvents = filterType === "all" ? events : events.filter((event) => event.type === filterType)

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Header */}
      <div className="bg-gray-900/50 backdrop-blur-sm border-b border-gray-700 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <HamburgerMenu />
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-600 rounded-lg">
                  <CalendarIcon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-white">Calendar</h1>
                  <p className="text-sm text-gray-400">Manage your events and deadlines</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" className="border-gray-600 text-gray-300 bg-transparent">
                <Search className="w-4 h-4 mr-2" />
                Search
              </Button>
              <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                <Plus className="w-4 h-4 mr-2" />
                Add Event
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Calendar View */}
          <div className="lg:col-span-3">
            <Card className="bg-gray-800/50 border-gray-700 backdrop-blur-sm">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() - 1))}
                      className="text-gray-300 hover:text-white"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </Button>
                    <h2 className="text-2xl font-bold text-white">
                      {monthNames[selectedDate.getMonth()]} {selectedDate.getFullYear()}
                    </h2>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1))}
                      className="text-gray-300 hover:text-white"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="flex items-center gap-2">
                    {["month", "week", "day"].map((mode) => (
                      <Button
                        key={mode}
                        variant={viewMode === mode ? "default" : "ghost"}
                        size="sm"
                        onClick={() => setViewMode(mode as any)}
                        className={viewMode === mode ? "bg-blue-600" : "text-gray-300"}
                      >
                        {mode.charAt(0).toUpperCase() + mode.slice(1)}
                      </Button>
                    ))}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {/* Calendar Grid */}
                <div className="grid grid-cols-7 gap-1 mb-4">
                  {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                    <div key={day} className="p-3 text-center text-sm font-medium text-gray-400">
                      {day}
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-1">
                  {Array.from({ length: getFirstDayOfMonth(selectedDate) }, (_, i) => (
                    <div key={`empty-${i}`} className="p-3 h-24"></div>
                  ))}
                  {Array.from({ length: getDaysInMonth(selectedDate) }, (_, i) => {
                    const day = i + 1
                    const dayEvents = events.filter((event) => {
                      const eventDate = new Date(event.date)
                      return (
                        eventDate.getDate() === day &&
                        eventDate.getMonth() === selectedDate.getMonth() &&
                        eventDate.getFullYear() === selectedDate.getFullYear()
                      )
                    })

                    return (
                      <div
                        key={day}
                        className="p-2 h-24 border border-gray-700 rounded-lg hover:bg-gray-700/30 transition-all duration-200 cursor-pointer group"
                      >
                        <div className="text-sm text-white font-medium mb-1">{day}</div>
                        <div className="space-y-1">
                          {dayEvents.slice(0, 2).map((event, idx) => (
                            <div
                              key={idx}
                              className={`text-xs px-2 py-1 rounded text-white truncate ${event.color} opacity-80 group-hover:opacity-100 transition-opacity`}
                            >
                              {event.title}
                            </div>
                          ))}
                          {dayEvents.length > 2 && (
                            <div className="text-xs text-gray-400">+{dayEvents.length - 2} more</div>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Filters */}
            <Card className="bg-gray-800/50 border-gray-700 backdrop-blur-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-white flex items-center gap-2">
                  <Filter className="w-4 h-4" />
                  Filters
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { value: "all", label: "All Events", count: events.length },
                  {
                    value: "hackathon",
                    label: "Hackathons",
                    count: events.filter((e) => e.type === "hackathon").length,
                  },
                  { value: "meeting", label: "Meetings", count: events.filter((e) => e.type === "meeting").length },
                  {
                    value: "conference",
                    label: "Conferences",
                    count: events.filter((e) => e.type === "conference").length,
                  },
                  { value: "workshop", label: "Workshops", count: events.filter((e) => e.type === "workshop").length },
                ].map((filter) => (
                  <button
                    key={filter.value}
                    onClick={() => setFilterType(filter.value)}
                    className={`w-full flex items-center justify-between p-3 rounded-lg transition-all duration-200 ${
                      filterType === filter.value
                        ? "bg-blue-600 text-white"
                        : "bg-gray-700/50 text-gray-300 hover:bg-gray-700"
                    }`}
                  >
                    <span>{filter.label}</span>
                    <Badge variant="secondary" className="bg-gray-600 text-white">
                      {filter.count}
                    </Badge>
                  </button>
                ))}
              </CardContent>
            </Card>

            {/* Upcoming Events */}
            <Card className="bg-gray-800/50 border-gray-700 backdrop-blur-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-white flex items-center gap-2">
                  <Bell className="w-4 h-4" />
                  Upcoming Events
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {filteredEvents.slice(0, 3).map((event) => (
                  <div
                    key={event.id}
                    className="p-4 bg-gray-700/30 rounded-lg border border-gray-600 hover:border-gray-500 transition-all duration-200 group cursor-pointer"
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-3 h-3 rounded-full ${event.color} mt-2 group-hover:scale-110 transition-transform`}
                      ></div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-white truncate group-hover:text-blue-400 transition-colors">
                          {event.title}
                        </h4>
                        <div className="flex items-center gap-2 mt-1 text-sm text-gray-400">
                          <Clock className="w-3 h-3" />
                          {event.time}
                        </div>
                        <div className="flex items-center gap-2 mt-1 text-sm text-gray-400">
                          <MapPin className="w-3 h-3" />
                          {event.location}
                        </div>
                        {event.type === "hackathon" && (
                          <div className="flex items-center gap-2 mt-2">
                            <Badge className="bg-green-600 text-white">
                              <Trophy className="w-3 h-3 mr-1" />
                              {event.prize}
                            </Badge>
                          </div>
                        )}
                      </div>
                      <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-blue-400 transition-colors" />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="bg-gray-800/50 border-gray-700 backdrop-blur-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-white">This Month</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Total Events</span>
                  <span className="text-2xl font-bold text-white">{events.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Hackathons</span>
                  <span className="text-2xl font-bold text-blue-400">
                    {events.filter((e) => e.type === "hackathon").length}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Meetings</span>
                  <span className="text-2xl font-bold text-green-400">
                    {events.filter((e) => e.type === "meeting").length}
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
