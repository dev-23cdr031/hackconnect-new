export interface User {
  id: string
  name: string
  email: string
  avatar_url?: string
  bio?: string
  skills: string[]
  github_url?: string
  linkedin_url?: string
  portfolio_url?: string
  created_at: string
  updated_at: string
}

export interface Hackathon {
  id: string
  title: string
  description?: string
  image_url?: string
  start_date: string
  end_date: string
  location?: string
  type: "online" | "in-person" | "hybrid"
  themes: string[]
  max_participants?: number
  current_participants: number
  status: "upcoming" | "ongoing" | "past"
  created_at: string
  updated_at: string
}

export interface Team {
  id: string
  name: string
  description?: string
  hackathon_id?: string
  hackathon?: Hackathon
  leader_id: string
  leader?: User
  members?: User[]
  max_members: number
  current_members: number
  skills_needed: string[]
  status: "forming" | "active" | "completed"
  created_at: string
  updated_at: string
}

export interface Project {
  id: string
  title: string
  description?: string
  image_url?: string
  github_url?: string
  demo_url?: string
  technologies: string[]
  team_id?: string
  team?: Team
  hackathon_id?: string
  hackathon?: Hackathon
  user_id: string
  user?: User
  created_at: string
  updated_at: string
}

export interface Message {
  id: string
  content: string
  sender_id: string
  sender?: User
  team_id?: string
  team?: Team
  hackathon_id?: string
  hackathon?: Hackathon
  created_at: string
  updated_at: string
}

export interface TeamMember {
  id: string
  team_id: string
  user_id: string
  role: "leader" | "member"
  joined_at: string
}

export interface HackathonParticipant {
  id: string
  hackathon_id: string
  user_id: string
  joined_at: string
}
