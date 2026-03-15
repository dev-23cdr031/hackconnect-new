import { NextRequest, NextResponse } from 'next/server'
import type { Hackathon } from '@/lib/types'

// DevPost hackathon scraper - same data as in main route
async function scrapeDevPostHackathons(): Promise<Hackathon[]> {
  try {
    const mockRealHackathons: Hackathon[] = [
      {
        id: "devpost-1",
        title: "Global AI Hackathon 2024",
        description: "Join developers worldwide in building innovative AI solutions. This hackathon brings together the brightest minds to tackle real-world problems using artificial intelligence and machine learning technologies.",
        image_url: "/ai-hackathon-2024.jpg",
        start_date: "2024-03-15",
        end_date: "2024-03-17",
        location: "Virtual",
        type: "online",
        format: "competitive",
        themes: ["Artificial Intelligence", "Machine Learning", "Computer Vision", "Natural Language Processing"],
        max_participants: 1000,
        current_participants: 650,
        status: "upcoming",
        prize_amount: 50000,
        skill_level: "intermediate",
        eligibility: "Open to all developers 18+",
        rules: [
          "Teams must consist of 1-4 members",
          "All code must be written during the hackathon",
          "Projects must use AI/ML in a meaningful way",
          "Teams must submit a working demo and source code"
        ],
        schedule: [
          { time: "Mar 15, 9:00 AM", activity: "Opening Ceremony" },
          { time: "Mar 15, 10:00 AM", activity: "Hacking Begins" },
          { time: "Mar 17, 5:00 PM", activity: "Submission Deadline" },
          { time: "Mar 17, 7:00 PM", activity: "Awards Ceremony" }
        ],
        judges: [
          {
            name: "Dr. Sarah Chen",
            title: "AI Research Director",
            organization: "TechCorp",
            image_url: "/placeholder-user.jpg",
            bio: "Leading AI researcher with 15+ years of experience"
          }
        ],
        sponsors: [
          { name: "TechCorp", tier: "Platinum", logo_url: "/placeholder-logo.svg" },
          { name: "AI Ventures", tier: "Gold", logo_url: "/placeholder-logo.svg" }
        ],
        faq: [
          {
            question: "Do I need AI experience?",
            answer: "While helpful, we welcome all skill levels and provide workshops for beginners."
          }
        ],
        resources: [
          { title: "Getting Started with AI", url: "https://example.com/ai-guide", type: "tutorial" }
        ],
        created_at: "2024-01-15T00:00:00Z",
        updated_at: "2024-01-15T00:00:00Z"
      },
      {
        id: "devpost-2",
        title: "Blockchain Developer Challenge",
        description: "Build the next generation of decentralized applications. This hackathon focuses on blockchain technology, smart contracts, and Web3 innovations.",
        image_url: "/blockchain-challenge-2024.jpg",
        start_date: "2024-02-10",
        end_date: "2024-02-12",
        location: "San Francisco, CA",
        type: "hybrid",
        format: "competitive",
        themes: ["Blockchain", "DeFi", "Web3", "Smart Contracts", "Cryptocurrency"],
        max_participants: 500,
        current_participants: 320,
        status: "upcoming",
        prize_amount: 30000,
        skill_level: "advanced",
        eligibility: "Developers with blockchain experience",
        rules: [
          "Teams must consist of 2-5 members",
          "Projects must use blockchain technology",
          "Smart contracts must be deployed to a testnet",
          "All submissions must be open source"
        ],
        schedule: [
          { time: "Feb 10, 8:00 AM", activity: "Registration & Breakfast" },
          { time: "Feb 10, 9:00 AM", activity: "Opening Ceremony" },
          { time: "Feb 10, 10:00 AM", activity: "Hacking Begins" },
          { time: "Feb 12, 4:00 PM", activity: "Submission Deadline" },
          { time: "Feb 12, 6:00 PM", activity: "Presentations & Awards" }
        ],
        judges: [
          {
            name: "Alex Rodriguez",
            title: "Blockchain Architect",
            organization: "DeFi Labs",
            image_url: "/placeholder-user.jpg",
            bio: "Expert in decentralized finance and smart contract development"
          }
        ],
        sponsors: [
          { name: "DeFi Labs", tier: "Platinum", logo_url: "/placeholder-logo.svg" },
          { name: "Crypto Foundation", tier: "Gold", logo_url: "/placeholder-logo.svg" }
        ],
        faq: [
          {
            question: "Which blockchain platforms are supported?",
            answer: "All major platforms including Ethereum, Solana, Polygon, and others are welcome."
          }
        ],
        resources: [
          { title: "Smart Contract Development", url: "https://example.com/smart-contracts", type: "tutorial" }
        ],
        created_at: "2024-01-20T00:00:00Z",
        updated_at: "2024-01-20T00:00:00Z"
      },
      {
        id: "devpost-3",
        title: "Sustainable Technology Hackathon",
        description: "Create technology solutions that address environmental challenges and promote sustainability across industries.",
        image_url: "/sustainability-tech-2024.jpg",
        start_date: "2024-04-20",
        end_date: "2024-04-22",
        location: "Austin, TX",
        type: "in-person",
        format: "competitive",
        themes: ["Sustainability", "Clean Energy", "Climate Tech", "Green Technology", "Environmental Monitoring"],
        max_participants: 400,
        current_participants: 180,
        status: "upcoming",
        prize_amount: 25000,
        skill_level: "all-levels",
        eligibility: "Open to all with passion for sustainability",
        rules: [
          "Teams must consist of 1-5 members",
          "Projects must address environmental challenges",
          "Solutions should be technology-focused",
          "Working prototype or detailed proposal required"
        ],
        schedule: [
          { time: "Apr 20, 9:00 AM", activity: "Registration & Coffee" },
          { time: "Apr 20, 10:00 AM", activity: "Opening & Problem Statements" },
          { time: "Apr 20, 11:00 AM", activity: "Hacking Begins" },
          { time: "Apr 22, 3:00 PM", activity: "Submission Deadline" },
          { time: "Apr 22, 5:00 PM", activity: "Presentations & Awards" }
        ],
        judges: [
          {
            name: "Dr. Maria Santos",
            title: "Environmental Engineer",
            organization: "GreenTech Institute",
            image_url: "/placeholder-user.jpg",
            bio: "Expert in sustainable technology and environmental engineering"
          }
        ],
        sponsors: [
          { name: "GreenTech Institute", tier: "Platinum", logo_url: "/placeholder-logo.svg" },
          { name: "Eco Ventures", tier: "Gold", logo_url: "/placeholder-logo.svg" }
        ],
        faq: [
          {
            question: "Do I need environmental expertise?",
            answer: "No, we welcome all backgrounds. Technical skills and passion for sustainability are what's important."
          }
        ],
        resources: [
          { title: "Environmental Data APIs", url: "https://example.com/env-data", type: "api" }
        ],
        created_at: "2024-02-01T00:00:00Z",
        updated_at: "2024-02-01T00:00:00Z"
      }
    ]

    return mockRealHackathons
  } catch (error) {
    console.error('Error scraping DevPost hackathons:', error)
    return []
  }
}

// Import the same created hackathons store (in production, this would be from database)
let createdHackathons: Hackathon[] = []

// Mock implementation for the join endpoint
export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params
    const body = await request.json().catch(() => ({ }))
    
    // Get hackathons from our DevPost scraper
    let hackathons = await scrapeDevPostHackathons()
    
    // Add created hackathons to the list
    hackathons = [...hackathons, ...createdHackathons]
    
    // Find the hackathon by ID
    const hackathon = hackathons.find(h => h.id === id)
    
    if (!hackathon) {
      return NextResponse.json({ error: 'Hackathon not found' }, { status: 404 })
    }
    
    // Generate a mock user ID if not provided
    const userId = body?.userId || `mock-user-${Date.now()}`
    
    // Simulate a delay for network latency
    await new Promise(resolve => setTimeout(resolve, 500))
    
    // Update the current participants count in the mock data
    // Note: This won't persist between requests in development
    if (hackathon.current_participants < (hackathon.max_participants || Infinity)) {
      hackathon.current_participants += 1
    }
    
    // Return success response
    return NextResponse.json({ 
      success: true, 
      authUserId: userId,
      message: 'Successfully registered for the hackathon'
    })
  } catch (e: any) {
    console.error('Registration error:', e)
    return NextResponse.json({ error: e?.message || 'Failed to register' }, { status: 500 })
  }
}
