"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { X, Plus } from "lucide-react"

interface Project {
  title: string
  description: string
  technologies: string[]
  githubUrl?: string
  liveUrl?: string
}

interface AddProjectModalProps {
  isOpen: boolean
  onClose: () => void
  onAdd: (project: Project) => void
}

export function AddProjectModal({ isOpen, onClose, onAdd }: AddProjectModalProps) {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [technologies, setTechnologies] = useState<string[]>([])
  const [githubUrl, setGithubUrl] = useState("")
  const [liveUrl, setLiveUrl] = useState("")
  const [customTech, setCustomTech] = useState("")

  const commonTechnologies = [
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Python",
    "Node.js",
    "Express",
    "MongoDB",
    "PostgreSQL",
    "Tailwind CSS",
    "HTML",
    "CSS",
    "Vue.js",
    "Angular",
    "Django",
    "Flask",
    "AWS",
    "Docker",
    "Git",
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (title && description) {
      onAdd({
        title,
        description,
        technologies,
        githubUrl: githubUrl || undefined,
        liveUrl: liveUrl || undefined,
      })
      // Reset form
      setTitle("")
      setDescription("")
      setTechnologies([])
      setGithubUrl("")
      setLiveUrl("")
      setCustomTech("")
      onClose()
    }
  }

  const addTechnology = (tech: string) => {
    if (tech && !technologies.includes(tech)) {
      setTechnologies([...technologies, tech])
    }
  }

  const removeTechnology = (tech: string) => {
    setTechnologies(technologies.filter((t) => t !== tech))
  }

  const handleAddCustomTech = () => {
    if (customTech.trim()) {
      addTechnology(customTech.trim())
      setCustomTech("")
    }
  }

  const handleCustomTechKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault()
      handleAddCustomTech()
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-gray-900 rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-white">Add New Project</h2>
          <Button variant="ghost" size="sm" onClick={onClose} className="text-gray-400 hover:text-white">
            <X className="w-4 h-4" />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="title" className="text-white">
              Project Title
            </Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="bg-gray-800 border-gray-700 text-white"
              placeholder="Enter project title"
              required
            />
          </div>

          <div>
            <Label htmlFor="description" className="text-white">
              Description
            </Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="bg-gray-800 border-gray-700 text-white"
              placeholder="Describe your project"
              rows={4}
              required
            />
          </div>

          <div>
            <Label className="text-white">Technologies</Label>
            <div className="flex gap-2 mb-3">
              <Input
                value={customTech}
                onChange={(e) => setCustomTech(e.target.value)}
                onKeyPress={handleCustomTechKeyPress}
                className="bg-gray-800 border-gray-700 text-white flex-1"
                placeholder="Add custom technology"
              />
              <Button type="button" onClick={handleAddCustomTech} size="sm" className="bg-blue-600 hover:bg-blue-700">
                <Plus className="w-4 h-4" />
              </Button>
            </div>

            <div className="flex flex-wrap gap-2 mb-3">
              {commonTechnologies.map((tech) => (
                <Button
                  key={tech}
                  type="button"
                  variant={technologies.includes(tech) ? "default" : "outline"}
                  size="sm"
                  onClick={() => (technologies.includes(tech) ? removeTechnology(tech) : addTechnology(tech))}
                  className={
                    technologies.includes(tech)
                      ? "bg-blue-600 hover:bg-blue-700 text-white"
                      : "border-gray-600 text-gray-300 hover:bg-gray-800"
                  }
                >
                  {tech}
                </Button>
              ))}
            </div>

            {technologies.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {technologies.map((tech) => (
                  <Badge key={tech} className="bg-blue-600 text-white flex items-center gap-1">
                    {tech}
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeTechnology(tech)}
                      className="h-auto p-0 text-white hover:bg-blue-700"
                    >
                      <X className="w-3 h-3" />
                    </Button>
                  </Badge>
                ))}
              </div>
            )}
          </div>

          <div>
            <Label htmlFor="githubUrl" className="text-white">
              GitHub URL (Optional)
            </Label>
            <Input
              id="githubUrl"
              value={githubUrl}
              onChange={(e) => setGithubUrl(e.target.value)}
              className="bg-gray-800 border-gray-700 text-white"
              placeholder="https://github.com/username/project"
            />
          </div>

          <div>
            <Label htmlFor="liveUrl" className="text-white">
              Live Demo URL (Optional)
            </Label>
            <Input
              id="liveUrl"
              value={liveUrl}
              onChange={(e) => setLiveUrl(e.target.value)}
              className="bg-gray-800 border-gray-700 text-white"
              placeholder="https://your-project.com"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white flex-1">
              Add Project
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="border-gray-600 text-gray-300 hover:bg-gray-800 flex-1 bg-transparent"
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
