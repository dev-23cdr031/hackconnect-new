"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Users, MessageCircle } from "lucide-react"
import type { Team } from "@/lib/types"

interface TeamCardProps {
  team: Team
  onJoin: (teamId: string) => void
  onMessage: (teamId: string) => void
}

export function TeamCard({ team, onJoin, onMessage }: TeamCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "forming":
        return "bg-yellow-500/20 text-yellow-400"
      case "active":
        return "bg-green-500/20 text-green-400"
      case "completed":
        return "bg-gray-500/20 text-gray-400"
      default:
        return "bg-yellow-500/20 text-yellow-400"
    }
  }

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 hover:border-blue-500 transition-all duration-300">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-semibold text-white">{team.name}</h3>
        <Badge className={getStatusColor(team.status)}>{team.status}</Badge>
      </div>

      {team.hackathon && <p className="text-blue-400 text-sm mb-3">{team.hackathon.title}</p>}

      {team.description && <p className="text-gray-400 text-sm mb-4 line-clamp-2">{team.description}</p>}

      <div className="mb-4">
        <p className="text-sm text-gray-400 mb-2">
          Members ({team.current_members}/{team.max_members})
        </p>
        <div className="flex flex-wrap gap-2">
          {team.members?.slice(0, 4).map((member) => (
            <div key={member.id} className="flex items-center gap-2">
              <Avatar className="w-8 h-8">
                <AvatarImage src={member.avatar_url || "/placeholder.svg"} />
                <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <span className="text-sm text-gray-300">{member.name}</span>
            </div>
          ))}
        </div>
      </div>

      {team.skills_needed && team.skills_needed.length > 0 && (
        <div className="mb-4">
          <p className="text-sm text-gray-400 mb-2">Skills Needed</p>
          <div className="flex flex-wrap gap-2">
            {team.skills_needed.slice(0, 3).map((skill, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {skill}
              </Badge>
            ))}
            {team.skills_needed.length > 3 && (
              <Badge variant="secondary" className="text-xs">
                +{team.skills_needed.length - 3} more
              </Badge>
            )}
          </div>
        </div>
      )}

      <div className="flex justify-between items-center pt-4 border-t border-gray-800">
        <div className="text-sm text-blue-400">
          {team.max_members - team.current_members > 0
            ? `Looking for ${team.max_members - team.current_members} more member${team.max_members - team.current_members > 1 ? "s" : ""}`
            : "Team is full"}
        </div>

        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onMessage(team.id)}
            className="bg-gray-800 border-gray-600 text-gray-200 hover:bg-gray-700"
          >
            <MessageCircle className="w-4 h-4 mr-1" />
            Message
          </Button>
          {team.max_members - team.current_members > 0 && (
            <Button size="sm" onClick={() => onJoin(team.id)} className="bg-blue-600 hover:bg-blue-700 text-white">
              <Users className="w-4 h-4 mr-1" />
              Join Team
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
