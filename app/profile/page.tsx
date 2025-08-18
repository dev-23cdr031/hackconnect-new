"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { EditProfileModal } from "@/components/edit-profile-modal"
import { AddSkillModal } from "@/components/add-skill-modal"
import { AddProjectModal } from "@/components/add-project-modal"
import {
  Settings,
  Edit,
  Plus,
  Github,
  Linkedin,
  ExternalLink,
  MapPin,
  Mail,
  Calendar,
  Award,
  Code,
  Briefcase,
  X,
} from "lucide-react"

interface User {
  id: string
  name: string
  email: string
  bio: string
  location: string
  jobTitle: string
  avatar: string
  githubUrl?: string
  linkedinUrl?: string
  portfolioUrl?: string
}

interface Skill {
  id: string
  name: string
  level: number
}

interface Project {
  id: string
  title: string
  description: string
  technologies: string[]
  githubUrl?: string
  liveUrl?: string
  image?: string
}

export default function ProfilePage() {
  const [user, setUser] = useState<User>({
    id: "1",
    name: "Dev Dharrshan",
    email: "dev@hackconnect.com",
    bio: "Full-stack developer passionate about AI and blockchain technology. Love building innovative solutions at hackathons and collaborating with amazing teams!",
    location: "San Francisco, CA",
    jobTitle: "Full Stack Developer",
    avatar: "/placeholder.svg?height=120&width=120",
    githubUrl: "https://github.com/devdharrshan",
    linkedinUrl: "https://linkedin.com/in/devdharrshan",
    portfolioUrl: "https://yourportfolio.com",
  })

  const [skills, setSkills] = useState<Skill[]>([
    { id: "1", name: "React", level: 90 },
    { id: "2", name: "Node.js", level: 85 },
    { id: "3", name: "Python", level: 80 },
    { id: "4", name: "TypeScript", level: 88 },
    { id: "5", name: "PostgreSQL", level: 75 },
    { id: "6", name: "Docker", level: 70 },
    { id: "7", name: "AWS", level: 65 },
    { id: "8", name: "Machine Learning", level: 60 },
  ])

  const [projects, setProjects] = useState<Project[]>([
    {
      id: "1",
      title: "AI Task Manager",
      description: "Smart task management app with AI-powered prioritization and scheduling.",
      technologies: ["React", "Node.js", "OpenAI API", "MongoDB"],
      githubUrl: "https://github.com/devdharrshan/ai-task-manager",
      liveUrl: "https://ai-task-manager.vercel.app",
      image: "/ai-task-manager.png",
    },
    {
      id: "2",
      title: "Blockchain Voting System",
      description: "Decentralized voting platform ensuring transparency and security.",
      technologies: ["Solidity", "React", "Web3.js", "IPFS"],
      githubUrl: "https://github.com/devdharrshan/blockchain-voting",
      liveUrl: "https://blockchain-voting.netlify.app",
      image: "/blockchain-voting.png",
    },
    {
      id: "3",
      title: "Real-time Chat App",
      description: "Modern chat application with real-time messaging and file sharing.",
      technologies: ["React", "Socket.io", "Express", "Redis"],
      githubUrl: "https://github.com/devdharrshan/realtime-chat",
      liveUrl: "https://realtime-chat-app.herokuapp.com",
    },
  ])

  const [showEditProfile, setShowEditProfile] = useState(false)
  const [showAddSkill, setShowAddSkill] = useState(false)
  const [showAddProject, setShowAddProject] = useState(false)

  const handleUpdateProfile = (updatedUser: Partial<User>) => {
    setUser((prev) => ({ ...prev, ...updatedUser }))
    setShowEditProfile(false)
  }

  const handleAddSkill = (skillName: string) => {
    const newSkill: Skill = {
      id: Date.now().toString(),
      name: skillName,
      level: 75, // Default level
    }
    setSkills((prev) => [...prev, newSkill])
    setShowAddSkill(false)
  }

  const handleAddProject = (projectData: {
    title: string
    description: string
    technologies: string[]
    githubUrl?: string
    liveUrl?: string
  }) => {
    const newProject: Project = {
      id: Date.now().toString(),
      ...projectData,
    }
    setProjects((prev) => [...prev, newProject])
    setShowAddProject(false)
  }

  const removeSkill = (skillId: string) => {
    setSkills((prev) => prev.filter((skill) => skill.id !== skillId))
  }

  const removeProject = (projectId: string) => {
    setProjects((prev) => prev.filter((project) => project.id !== projectId))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            My Profile
          </h1>
          <div className="flex gap-4">
            <Button onClick={() => setShowEditProfile(true)} className="bg-blue-600 hover:bg-blue-700 text-white">
              <Edit className="w-4 h-4 mr-2" />
              Edit Profile
            </Button>
            <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800 bg-transparent">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </Button>
          </div>
        </div>

        {/* Profile Header */}
        <Card className="bg-gray-800/50 border-gray-700 backdrop-blur-sm mb-8">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              <Avatar className="w-32 h-32 border-4 border-blue-500/20">
                <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                <AvatarFallback className="bg-blue-600 text-white text-2xl">
                  {user.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>

              <div className="flex-1 text-center md:text-left">
                <h2 className="text-3xl font-bold mb-2">{user.name}</h2>
                <p className="text-xl text-blue-400 mb-4">{user.jobTitle}</p>
                <p className="text-gray-300 mb-4 max-w-2xl">{user.bio}</p>

                <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-6">
                  <div className="flex items-center gap-2 text-gray-300">
                    <MapPin className="w-4 h-4" />
                    <span>{user.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-300">
                    <Mail className="w-4 h-4" />
                    <span>{user.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-300">
                    <Calendar className="w-4 h-4" />
                    <span>Available for Projects</span>
                  </div>
                </div>

                <div className="flex justify-center md:justify-start gap-4">
                  {user.githubUrl && (
                    <a
                      href={user.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                  )}
                  {user.linkedinUrl && (
                    <a
                      href={user.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                  )}
                  {user.portfolioUrl && (
                    <a
                      href={user.portfolioUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Skills Section */}
          <Card className="bg-gray-800/50 border-gray-700 backdrop-blur-sm">
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="flex items-center gap-2 text-blue-400">
                  <Code className="w-5 h-5" />
                  Skills ({skills.length})
                </CardTitle>
                <Button
                  onClick={() => setShowAddSkill(true)}
                  size="sm"
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Skill
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {skills.map((skill) => (
                <div key={skill.id} className="group">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium">{skill.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-blue-400">{skill.level}%</span>
                      <Button
                        onClick={() => removeSkill(skill.id)}
                        size="sm"
                        variant="ghost"
                        className="opacity-0 group-hover:opacity-100 transition-opacity text-red-400 hover:text-red-300 hover:bg-red-900/20"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
              {skills.length === 0 && (
                <p className="text-gray-400 text-center py-8">No skills added yet. Add your first skill!</p>
              )}
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card className="bg-gray-800/50 border-gray-700 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-purple-400">
                <Award className="w-5 h-5" />
                Quick Stats
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-blue-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-blue-400">{skills.length}</div>
                  <div className="text-sm text-gray-400">Skills</div>
                </div>
                <div className="text-center p-4 bg-purple-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-purple-400">{projects.length}</div>
                  <div className="text-sm text-gray-400">Projects</div>
                </div>
                <div className="text-center p-4 bg-green-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-green-400">
                    {Math.round(skills.reduce((acc, skill) => acc + skill.level, 0) / skills.length) || 0}%
                  </div>
                  <div className="text-sm text-gray-400">Avg Skill Level</div>
                </div>
                <div className="text-center p-4 bg-yellow-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-yellow-400">4.8</div>
                  <div className="text-sm text-gray-400">Rating</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Projects Section */}
        <Card className="bg-gray-800/50 border-gray-700 backdrop-blur-sm mt-8">
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle className="flex items-center gap-2 text-green-400">
                <Briefcase className="w-5 h-5" />
                Projects ({projects.length})
              </CardTitle>
              <Button onClick={() => setShowAddProject(true)} className="bg-green-600 hover:bg-green-700 text-white">
                <Plus className="w-4 h-4 mr-2" />
                Add Project
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {projects.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project) => (
                  <Card
                    key={project.id}
                    className="bg-gray-700/50 border-gray-600 group hover:bg-gray-700/70 transition-all duration-300"
                  >
                    <CardContent className="p-6">
                      {project.image && (
                        <div className="mb-4 rounded-lg overflow-hidden">
                          <img
                            src={project.image || "/placeholder.svg"}
                            alt={project.title}
                            className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                      )}

                      <div className="flex justify-between items-start mb-3">
                        <h3 className="font-semibold text-lg">{project.title}</h3>
                        <Button
                          onClick={() => removeProject(project.id)}
                          size="sm"
                          variant="ghost"
                          className="opacity-0 group-hover:opacity-100 transition-opacity text-red-400 hover:text-red-300 hover:bg-red-900/20"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>

                      <p className="text-gray-300 text-sm mb-4">{project.description}</p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.technologies.map((tech, index) => (
                          <Badge key={index} variant="secondary" className="bg-blue-900/30 text-blue-300 text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex gap-2">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 px-3 py-1 bg-gray-600 hover:bg-gray-500 rounded text-sm transition-colors"
                          >
                            <Github className="w-3 h-3" />
                            Code
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 px-3 py-1 bg-blue-600 hover:bg-blue-500 rounded text-sm transition-colors"
                          >
                            <ExternalLink className="w-3 h-3" />
                            Live
                          </a>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Briefcase className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400 mb-4">No projects added yet</p>
                <Button onClick={() => setShowAddProject(true)} className="bg-green-600 hover:bg-green-700 text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Your First Project
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Modals */}
      {showEditProfile && (
        <EditProfileModal user={user} onClose={() => setShowEditProfile(false)} onSave={handleUpdateProfile} />
      )}

      {showAddSkill && (
        <AddSkillModal
          existingSkills={skills.map((skill) => skill.name)}
          onClose={() => setShowAddSkill(false)}
          onAdd={handleAddSkill}
        />
      )}

      {showAddProject && (
        <AddProjectModal isOpen={showAddProject} onClose={() => setShowAddProject(false)} onAdd={handleAddProject} />
      )}
    </div>
  )
}
