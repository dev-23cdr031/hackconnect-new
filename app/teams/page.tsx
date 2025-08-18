"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Plus, Home, Users, MessageCircle, User, Filter, UserPlus, Zap, Compass } from "lucide-react"
import Link from "next/link"
import { HamburgerMenu } from "@/components/hamburger-menu"

export default function TeamsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [skillFilter, setSkillFilter] = useState<string>("all")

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
          <Link href="/teams" className="text-blue-400 font-medium flex items-center gap-2">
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
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Users className="w-8 h-8 text-purple-400" />
              <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Find Your Team
              </h1>
            </div>
            <p className="text-gray-400 text-lg">Join existing teams or create your own for upcoming hackathons</p>
          </div>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link href="/teams/create">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <Plus className="w-4 h-4 mr-2" />
                Create Team
              </Button>
            </Link>
            <Link href="/teams/find">
              <Button variant="outline" className="bg-gray-800/50 border-gray-600 text-gray-200 hover:bg-gray-700">
                <Search className="w-4 h-4 mr-2" />
                Find Teams
              </Button>
            </Link>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 mb-8 border border-gray-800">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search teams, hackathons, skills..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-gray-800/50 border-gray-700 text-white placeholder-gray-400 focus:border-purple-500"
                />
              </div>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-48 bg-gray-800/50 border-gray-700 text-white">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-700">
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="recruiting">Recruiting</SelectItem>
                <SelectItem value="full">Full</SelectItem>
                <SelectItem value="disbanded">Disbanded</SelectItem>
              </SelectContent>
            </Select>
            <Select value={skillFilter} onValueChange={setSkillFilter}>
              <SelectTrigger className="w-full md:w-48 bg-gray-800/50 border-gray-700 text-white">
                <SelectValue placeholder="Skills" />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-700">
                <SelectItem value="all">All Skills</SelectItem>
                <SelectItem value="react">React</SelectItem>
                <SelectItem value="python">Python</SelectItem>
                <SelectItem value="node.js">Node.js</SelectItem>
                <SelectItem value="solidity">Solidity</SelectItem>
                <SelectItem value="flutter">Flutter</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="bg-gray-800/50 border-gray-600 text-gray-200 hover:bg-gray-700">
              <Filter className="w-4 h-4 mr-2" />
              More Filters
            </Button>
          </div>
        </div>

        {/* Empty State */}
        <div className="text-center py-20">
          <div className="max-w-md mx-auto">
            <div className="w-24 h-24 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6">
              <UserPlus className="w-12 h-12 text-gray-600" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-gray-300">Teams Are Forming</h3>
            <p className="text-gray-500 mb-8 leading-relaxed">
              Amazing teams are being created every day! Be the first to form your dream team or join an existing one
              that matches your skills and interests.
            </p>

            <div className="space-y-4">
              <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
                <Zap className="w-4 h-4" />
                <span>Quick team matching</span>
              </div>
              <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
                <Users className="w-4 h-4" />
                <span>Skill-based recommendations</span>
              </div>
              <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
                <MessageCircle className="w-4 h-4" />
                <span>Built-in team communication</span>
              </div>
            </div>

            <div className="mt-8 flex gap-4 justify-center">
              <Link href="/teams/create">
                <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Your Team
                </Button>
              </Link>
              <Button variant="outline" className="bg-gray-800/50 border-gray-600 text-gray-200 hover:bg-gray-700">
                <Search className="w-4 h-4 mr-2" />
                Browse Teams
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
