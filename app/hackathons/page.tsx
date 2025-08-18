"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Home, Compass, Filter, Calendar, MapPin, Users, Trophy, MessageCircle, User } from "lucide-react"
import Link from "next/link"
import { HamburgerMenu } from "@/components/hamburger-menu"

export default function HackathonsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [difficultyFilter, setDifficultyFilter] = useState<string>("all")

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
          <Link href="/teams" className="text-gray-300 hover:text-blue-400 flex items-center gap-2 transition-colors">
            <Users className="w-4 h-4" />
            Teams
          </Link>
          <Link
            href="/messages"
            className="text-gray-300 hover:text-blue-400 flex items-center gap-2 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Messages
          </Link>
          <Link href="/profile" className="text-gray-300 hover:text-blue-400 flex items-center gap-2 transition-colors">
            <User className="w-4 h-4" />
            Profile
          </Link>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Compass className="w-8 h-8 text-blue-400" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Explore Hackathons
            </h1>
          </div>
          <p className="text-gray-400 text-lg">
            Discover amazing hackathons and join the next big innovation challenge
          </p>
        </div>

        {/* Filters */}
        <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 mb-8 border border-gray-800">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search hackathons, technologies..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-gray-800/50 border-gray-700 text-white placeholder-gray-400 focus:border-blue-500"
                />
              </div>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-48 bg-gray-800/50 border-gray-700 text-white">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-700">
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="upcoming">Upcoming</SelectItem>
                <SelectItem value="ongoing">Ongoing</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
            <Select value={difficultyFilter} onValueChange={setDifficultyFilter}>
              <SelectTrigger className="w-full md:w-48 bg-gray-800/50 border-gray-700 text-white">
                <SelectValue placeholder="Difficulty" />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-700">
                <SelectItem value="all">All Levels</SelectItem>
                <SelectItem value="beginner">Beginner</SelectItem>
                <SelectItem value="intermediate">Intermediate</SelectItem>
                <SelectItem value="advanced">Advanced</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="bg-gray-800/50 border-gray-700 text-gray-200 hover:bg-gray-700">
              <Filter className="w-4 h-4 mr-2" />
              More Filters
            </Button>
          </div>
        </div>

        {/* Empty State */}
        <div className="text-center py-20">
          <div className="max-w-md mx-auto">
            <div className="w-24 h-24 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6">
              <Trophy className="w-12 h-12 text-gray-600" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-gray-300">Hackathons Coming Soon</h3>
            <p className="text-gray-500 mb-8 leading-relaxed">
              We're working hard to bring you the most exciting hackathons from around the world. Check back soon for
              amazing opportunities to showcase your skills!
            </p>

            <div className="space-y-4">
              <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
                <Calendar className="w-4 h-4" />
                <span>New hackathons added weekly</span>
              </div>
              <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
                <MapPin className="w-4 h-4" />
                <span>Global and local events</span>
              </div>
              <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
                <Users className="w-4 h-4" />
                <span>All skill levels welcome</span>
              </div>
            </div>

            <div className="mt-8">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">Get Notified</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
