"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, MapPin, Users } from "lucide-react"
import Image from "next/image"
import type { Hackathon } from "@/lib/types"

interface HackathonCardProps {
  hackathon: Hackathon
  onJoin: (hackathonId: string) => void
}

export function HackathonCard({ hackathon, onJoin }: HackathonCardProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "upcoming":
        return "bg-blue-500/20 text-blue-400"
      case "ongoing":
        return "bg-green-500/20 text-green-400"
      case "past":
        return "bg-gray-500/20 text-gray-400"
      default:
        return "bg-blue-500/20 text-blue-400"
    }
  }

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-lg overflow-hidden hover:border-blue-500 transition-all duration-300">
      <div className="relative">
        <Image
          src={hackathon.image_url || "/placeholder.svg?height=180&width=400"}
          alt={hackathon.title}
          width={400}
          height={180}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-3 right-3">
          <Badge className={getStatusColor(hackathon.status)}>{hackathon.status}</Badge>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-semibold text-white mb-3">{hackathon.title}</h3>

        <p className="text-gray-400 text-sm mb-4 line-clamp-2">{hackathon.description}</p>

        <div className="flex flex-wrap gap-3 mb-4 text-sm text-gray-400">
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            <span>{formatDate(hackathon.start_date)}</span>
          </div>
          {hackathon.location && (
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              <span className="truncate">{hackathon.location}</span>
            </div>
          )}
        </div>

        {hackathon.themes && hackathon.themes.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {hackathon.themes.slice(0, 3).map((theme, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {theme}
              </Badge>
            ))}
          </div>
        )}

        <div className="flex justify-between items-center pt-4 border-t border-gray-800">
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <Users className="w-4 h-4" />
            <span>{hackathon.current_participants} participating</span>
          </div>

          <Button
            onClick={() => onJoin(hackathon.id)}
            disabled={hackathon.status === "past"}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            {hackathon.status === "past" ? "Ended" : "Join Now"}
          </Button>
        </div>
      </div>
    </div>
  )
}
