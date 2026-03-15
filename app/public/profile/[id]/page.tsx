"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Github, Linkedin, Globe, Heart, MessageCircle, Star, Mail, Calendar } from "lucide-react"
import type { User as Profile } from "@/lib/types"

// Mock data - directly in component for reliability
const MOCK_USERS: Profile[] = [
  {
    id: '1',
    name: 'Alex Johnson',
    email: 'alex@example.com',
    title: 'Full Stack Developer',
    bio: 'Passionate about building scalable web applications and contributing to open source projects.',
    skills: ['JavaScript', 'React', 'Node.js', 'Python', 'PostgreSQL', 'AWS', 'Docker'],
    avatar_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    github_url: 'https://github.com/alexjohnson',
    linkedin_url: 'https://linkedin.com/in/alexjohnson',
    portfolio_url: 'https://alexjohnson.dev',
    created_at: '2024-01-15T10:00:00Z',
    updated_at: '2024-01-15T10:00:00Z'
  },
  {
    id: '2',
    name: 'Sarah Chen',
    email: 'sarah@example.com',
    title: 'UI/UX Designer',
    bio: 'Creating beautiful and intuitive user experiences.',
    skills: ['Figma', 'Adobe XD', 'User Research', 'Prototyping', 'Design Systems'],
    avatar_url: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    github_url: 'https://github.com/sarahchen',
    linkedin_url: 'https://linkedin.com/in/sarahchen',
    portfolio_url: 'https://sarahchen.design',
    created_at: '2024-01-14T10:00:00Z',
    updated_at: '2024-01-14T10:00:00Z'
  },
  {
    id: '3',
    name: 'Mike Rodriguez',
    email: 'mike@example.com',
    title: 'Data Scientist',
    bio: 'Machine learning enthusiast with expertise in predictive modeling.',
    skills: ['Python', 'TensorFlow', 'Pandas', 'SQL', 'Machine Learning'],
    avatar_url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    github_url: 'https://github.com/mikerodriguez',
    linkedin_url: 'https://linkedin.com/in/mikerodriguez',
    portfolio_url: 'https://mikerodriguez.ai',
    created_at: '2024-01-13T10:00:00Z',
    updated_at: '2024-01-13T10:00:00Z'
  }
]

export default function PublicProfilePage() {
  const params = useParams()
  const userId = params.id as string
  const [user, setUser] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [sendingRequest, setSendingRequest] = useState(false)

  console.log('🔍 Profile page loaded - userId:', userId, 'params:', params)

  useEffect(() => {
    console.log('🚀 useEffect triggered with userId:', userId)
    
    if (!userId) {
      console.log('❌ No userId provided')
      setError('No user ID provided')
      setLoading(false)
      return
    }

    // First try to fetch from API
    const fetchUser = async () => {
      try {
        const res = await fetch(`/api/users/${userId}`)
        if (res.ok) {
          const data = await res.json()
          console.log('✅ Found user from API:', data.name)
          setUser(data)
          setLoading(false)
          return true
        }
        return false
      } catch (error) {
        console.log('❌ Error fetching from API, falling back to mock data:', error)
        return false
      }
    }

    // Try API first, then fall back to mock data
    fetchUser().then(success => {
      if (!success) {
        // Fall back to mock data if API fails
        const foundUser = MOCK_USERS.find(u => u.id === userId)
        
        if (foundUser) {
          console.log('✅ Found user in mock data:', foundUser.name)
          setUser(foundUser)
          setLoading(false)
        } else {
          console.log('❌ User not found in mock data for ID:', userId)
          console.log('Available user IDs:', MOCK_USERS.map(u => u.id))
          setError(`User not found (ID: ${userId}). Available IDs: ${MOCK_USERS.map(u => u.id).join(', ')}`)
          setLoading(false)
        }
      }
    })
  }, [userId])

  const sendConnectionRequest = async () => {
    if (!user) return
    
    try {
      setSendingRequest(true)
      console.log('🔗 Sending connection request for user:', user.name)
      
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 800))
      
      alert('✅ Connection request sent successfully!')
    } catch (error) {
      console.error('Connection request error:', error)
      alert('❌ Failed to send connection request')
    } finally {
      setSendingRequest(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-t-blue-500 border-r-transparent border-b-purple-500 border-l-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-300">Loading profile...</p>
        </div>
      </div>
    )
  }

  if (error || !user) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-6">
          <div className="text-red-400 text-6xl mb-4">😞</div>
          <h1 className="text-2xl font-bold mb-2">Error Loading Profile</h1>
          <p className="text-gray-400 mb-4">{error || 'The profile you\'re looking for doesn\'t exist.'}</p>
          <div className="text-sm text-gray-500 mb-6">
            Debug info: userId = "{userId}", params = {JSON.stringify(params)}
          </div>
          <div className="flex flex-col gap-3">
            <Button 
              onClick={() => window.location.reload()} 
              className="bg-blue-600 hover:bg-blue-700"
            >
              Try Again
            </Button>
            <Link href="/public/profile/1">
              <Button className="bg-green-600 hover:bg-green-700 w-full">
                Use Test User (Debug)
              </Button>
            </Link>
            <Link href="/public">
              <Button variant="outline" className="border-gray-600 hover:bg-gray-800">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Profiles
              </Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="flex justify-between items-center p-6 md:px-12 bg-gray-900/80 backdrop-blur-sm sticky top-0 z-50">
        <Link href="/public" className="flex items-center gap-2 text-gray-300 hover:text-blue-400 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Profiles
        </Link>
        <Link
          href="/"
          className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
        >
          HackConnect
        </Link>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Profile Header */}
        <div className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 border border-gray-700 rounded-xl overflow-hidden shadow-xl mb-8">
          <div className="h-3 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
          
          <div className="p-8">
            <div className="flex flex-col md:flex-row items-start gap-8">
              {/* Avatar */}
              <div className="relative flex-shrink-0">
                <div className="absolute -inset-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-sm opacity-70"></div>
                <Image 
                  src={user.avatar_url || '/placeholder-user.jpg'} 
                  alt={user.name} 
                  width={120} 
                  height={120} 
                  className="relative rounded-full object-cover border-4 border-white/20"
                />
                <span className="absolute bottom-2 right-2 w-6 h-6 bg-green-500 border-4 border-gray-900 rounded-full"></span>
              </div>

              {/* Basic Info */}
              <div className="flex-1">
                <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
                  {user.name}
                </h1>
                <p className="text-xl text-gray-300 mb-4">{user.title}</p>
                
                {/* Contact Info */}
                <div className="flex flex-wrap gap-4 mb-6">
                  <div className="flex items-center gap-2 text-gray-400">
                    <Mail className="w-4 h-4" />
                    <span className="text-sm">{user.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm">Joined {new Date(user.created_at).toLocaleDateString()}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3">
                  <Button
                    onClick={sendConnectionRequest}
                    disabled={sendingRequest}
                    className="bg-gradient-to-r from-pink-600 to-red-600 hover:from-pink-700 hover:to-red-700 text-white border border-pink-700 shadow-md hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed transition-all"
                  >
                    <Heart className={`w-4 h-4 mr-2 ${sendingRequest ? '' : 'animate-pulse'}`}/>
                    {sendingRequest ? 'Sending...' : 'Connect'}
                  </Button>
                  <Button className="bg-gradient-to-r from-purple-600 to-purple-800 hover:from-purple-700 hover:to-purple-900 text-white border border-purple-700 shadow-md hover:shadow-lg transition-all">
                    <MessageCircle className="w-4 h-4 mr-2"/> 
                    Message
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About Section */}
            <div className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 border border-gray-700 rounded-xl p-6">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                <Star className="w-5 h-5 mr-2 text-blue-400" />
                About
              </h2>
              <p className="text-gray-300 leading-relaxed">
                {user.bio || 'No bio provided yet.'}
              </p>
            </div>

            {/* Skills Section */}
            <div className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 border border-gray-700 rounded-xl p-6">
              <h2 className="text-2xl font-bold text-white mb-4">Skills & Expertise</h2>
              {user.skills?.length ? (
                <div className="flex flex-wrap gap-3">
                  {user.skills.map((skill, index) => (
                    <span 
                      key={index}
                      className="px-4 py-2 bg-gradient-to-r from-purple-900/40 to-blue-900/40 border border-purple-700/30 rounded-full text-sm font-medium text-purple-300 hover:text-white hover:border-purple-500 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 italic">No skills listed yet.</p>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Links */}
            <div className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 border border-gray-700 rounded-xl p-6">
              <h3 className="text-lg font-bold text-white mb-4">Links</h3>
              <div className="space-y-3">
                {user.github_url && (
                  <a 
                    href={user.github_url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-gray-300 hover:text-blue-400 transition-colors"
                  >
                    <Github className="w-5 h-5" />
                    <span>GitHub</span>
                  </a>
                )}
                {user.linkedin_url && (
                  <a 
                    href={user.linkedin_url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-gray-300 hover:text-blue-400 transition-colors"
                  >
                    <Linkedin className="w-5 h-5" />
                    <span>LinkedIn</span>
                  </a>
                )}
                {user.portfolio_url && (
                  <a 
                    href={user.portfolio_url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-gray-300 hover:text-blue-400 transition-colors"
                  >
                    <Globe className="w-5 h-5" />
                    <span>Portfolio</span>
                  </a>
                )}
              </div>
            </div>

            {/* Stats */}
            <div className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 border border-gray-700 rounded-xl p-6">
              <h3 className="text-lg font-bold text-white mb-4">Stats</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Projects</span>
                  <span className="text-blue-400 font-bold">{Math.floor(Math.random() * 15) + 5}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Hackathons</span>
                  <span className="text-purple-400 font-bold">{Math.floor(Math.random() * 8) + 2}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Connections</span>
                  <span className="text-pink-400 font-bold">{Math.floor(Math.random() * 50) + 20}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}