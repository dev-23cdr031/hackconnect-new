'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { X } from 'lucide-react'

interface AddSkillModalProps {
  existingSkills: string[]
  onClose: () => void
  onAdd: (skill: string) => void
}

const POPULAR_SKILLS = [
  'JavaScript', 'TypeScript', 'React', 'Node.js', 'Python', 'Java', 'C++', 'Go',
  'Rust', 'Swift', 'Kotlin', 'Flutter', 'React Native', 'Vue.js', 'Angular',
  'Next.js', 'Express.js', 'Django', 'Flask', 'Spring Boot', 'Laravel',
  'PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'Docker', 'Kubernetes',
  'AWS', 'Azure', 'GCP', 'Git', 'GraphQL', 'REST API', 'Machine Learning',
  'AI', 'Data Science', 'Blockchain', 'Web3', 'Solidity', 'UI/UX Design',
  'Figma', 'Photoshop', 'DevOps', 'CI/CD', 'Testing', 'Agile'
]

export function AddSkillModal({ existingSkills, onClose, onAdd }: AddSkillModalProps) {
  const [customSkill, setCustomSkill] = useState('')

  const availableSkills = POPULAR_SKILLS.filter(skill => 
    !existingSkills.includes(skill)
  )

  const handleAddCustomSkill = (e: React.FormEvent) => {
    e.preventDefault()
    if (customSkill.trim() && !existingSkills.includes(customSkill.trim())) {
      onAdd(customSkill.trim())
      setCustomSkill('')
    }
  }

  const handleAddPopularSkill = (skill: string) => {
    onAdd(skill)
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="bg-gray-900 border-gray-800 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Add New Skill</CardTitle>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* Custom Skill Input */}
          <div>
            <Label htmlFor="customSkill">Add Custom Skill</Label>
            <form onSubmit={handleAddCustomSkill} className="flex gap-2 mt-2">
              <Input
                id="customSkill"
                value={customSkill}
                onChange={(e) => setCustomSkill(e.target.value)}
                placeholder="Enter skill name..."
                className="bg-gray-800 border-gray-700"
              />
              <Button type="submit" disabled={!customSkill.trim()}>
                Add
              </Button>
            </form>
          </div>

          {/* Popular Skills */}
          <div>
            <Label>Popular Skills</Label>
            <div className="flex flex-wrap gap-2 mt-2 max-h-60 overflow-y-auto">
              {availableSkills.map((skill) => (
                <Badge
                  key={skill}
                  variant="outline"
                  className="cursor-pointer hover:bg-blue-600/20 hover:border-blue-500 border-gray-600"
                  onClick={() => handleAddPopularSkill(skill)}
                >
                  {skill}
                </Badge>
              ))}
            </div>
            {availableSkills.length === 0 && (
              <p className="text-gray-400 text-sm mt-2">
                You've added all popular skills! Use the custom input above to add more.
              </p>
            )}
          </div>

          <div className="flex gap-3 pt-4">
            <Button 
              variant="outline" 
              onClick={onClose}
              className="border-gray-600"
            >
              Done
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
