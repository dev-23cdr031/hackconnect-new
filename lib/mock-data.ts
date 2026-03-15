import type { Hackathon } from '@/lib/types'

// Mock hackathon data with enhanced fields
export const mockHackathons: Hackathon[] = [
  {
    id: "1",
    title: "AI Innovation Challenge",
    description: "Build cutting-edge AI solutions to solve real-world problems. This hackathon focuses on practical applications of artificial intelligence and machine learning. Participants will have the opportunity to work with the latest AI technologies and receive mentorship from industry experts.",
    image_url: "/ai-hackathon.png",
    start_date: "2023-12-15",
    end_date: "2023-12-17",
    location: "San Francisco, CA",
    type: "hybrid",
    format: "competitive",
    themes: ["Artificial Intelligence", "Machine Learning", "Natural Language Processing", "Computer Vision", "Robotics"],
    max_participants: 500,
    current_participants: 342,
    status: "upcoming",
    prize_amount: 25000,
    skill_level: "intermediate",
    eligibility: "Open to all developers 18+",
    rules: [
      "Teams must consist of 1-4 members",
      "All code must be written during the hackathon",
      "Pre-existing libraries and frameworks are allowed",
      "Projects must use AI/ML in a meaningful way",
      "Teams must submit a working demo and source code",
      "Submissions will be judged on innovation, technical complexity, and practical application",
      "Participants must adhere to the code of conduct",
      "Each team will have 5 minutes to present their project",
      "Intellectual property rights remain with the participants",
      "Winners must be present at the awards ceremony to claim prizes"
    ],
    schedule: [
      { time: "Dec 15, 8:00 AM", activity: "Doors Open" },
      { time: "Dec 15, 9:00 AM", activity: "Registration & Check-in" },
      { time: "Dec 15, 10:00 AM", activity: "Opening Ceremony & Keynote Speaker" },
      { time: "Dec 15, 11:00 AM", activity: "Team Formation (for those without teams)" },
      { time: "Dec 15, 11:30 AM", activity: "Hacking Begins" },
      { time: "Dec 15, 12:30 PM", activity: "Lunch" },
      { time: "Dec 15, 2:00 PM", activity: "Workshop: Getting Started with ML Models" },
      { time: "Dec 15, 4:00 PM", activity: "Workshop: Ethical AI Development" },
      { time: "Dec 15, 6:00 PM", activity: "Dinner" },
      { time: "Dec 15, 8:00 PM", activity: "Mentor Office Hours" },
      { time: "Dec 15, 10:00 PM", activity: "Late Night Snacks" },
      { time: "Dec 16, 8:00 AM", activity: "Breakfast" },
      { time: "Dec 16, 10:00 AM", activity: "Workshop: Deploying AI Models" },
      { time: "Dec 16, 12:00 PM", activity: "Lunch" },
      { time: "Dec 16, 2:00 PM", activity: "Mentor Sessions" },
      { time: "Dec 16, 4:00 PM", activity: "Progress Check-in" },
      { time: "Dec 16, 6:00 PM", activity: "Dinner" },
      { time: "Dec 16, 8:00 PM", activity: "Game Break & Networking" },
      { time: "Dec 16, 10:00 PM", activity: "Late Night Snacks" },
      { time: "Dec 17, 8:00 AM", activity: "Breakfast" },
      { time: "Dec 17, 10:00 AM", activity: "Final Touches Workshop" },
      { time: "Dec 17, 11:00 AM", activity: "Hacking Ends" },
      { time: "Dec 17, 11:30 AM", activity: "Submission Deadline" },
      { time: "Dec 17, 12:00 PM", activity: "Lunch" },
      { time: "Dec 17, 1:00 PM", activity: "Project Presentations" },
      { time: "Dec 17, 4:00 PM", activity: "Judging Deliberation" },
      { time: "Dec 17, 5:30 PM", activity: "Awards Ceremony & Closing Remarks" },
      { time: "Dec 17, 7:00 PM", activity: "Afterparty & Networking" }
    ],
    judges: [
      { 
        name: "Dr. Sarah Chen", 
        title: "AI Research Director", 
        organization: "TechInnovate", 
        image_url: "/placeholder-user.jpg",
        bio: "Dr. Chen leads AI research at TechInnovate and has published over 50 papers on machine learning algorithms. She previously worked at Google Brain and holds a Ph.D. in Computer Science from Stanford."
      },
      { 
        name: "Michael Rodriguez", 
        title: "CTO", 
        organization: "AI Solutions Inc.", 
        image_url: "/placeholder-user.jpg",
        bio: "Michael has founded three successful AI startups and currently serves as CTO at AI Solutions Inc. He specializes in natural language processing and conversational AI systems."
      },
      { 
        name: "Priya Sharma", 
        title: "ML Engineering Lead", 
        organization: "DataSphere", 
        image_url: "/placeholder-user.jpg",
        bio: "Priya leads the machine learning engineering team at DataSphere, focusing on large-scale ML systems. She has extensive experience in computer vision and reinforcement learning."
      },
      { 
        name: "James Wilson", 
        title: "AI Ethics Researcher", 
        organization: "Tech Ethics Institute", 
        image_url: "/placeholder-user.jpg",
        bio: "James specializes in the ethical implications of AI systems and works to ensure responsible AI development. He advises several government agencies on AI policy."
      },
      { 
        name: "Dr. Emily Chang", 
        title: "Professor of Computer Science", 
        organization: "Berkeley University", 
        image_url: "/placeholder-user.jpg",
        bio: "Dr. Chang is a leading researcher in robotics and embodied AI. Her work has been featured in Science and Nature, and she leads the Robotics Lab at Berkeley."
      }
    ],
    sponsors: [
      { name: "TechCorp", tier: "Platinum", logo_url: "/placeholder-logo.svg" },
      { name: "AI Ventures", tier: "Gold", logo_url: "/placeholder-logo.svg" },
      { name: "DataTech", tier: "Silver", logo_url: "/placeholder-logo.svg" },
      { name: "CloudSystems", tier: "Bronze", logo_url: "/placeholder-logo.svg" }
    ],
    faq: [
      { 
        question: "Do I need to have a team before registering?", 
        answer: "No, you can register individually and form teams at the event. We'll have a team formation session at the beginning of the hackathon to help you find teammates with complementary skills."
      },
      { 
        question: "What should I bring?", 
        answer: "For in-person participants: laptop, charger, any hardware you plan to use, and personal items for overnight stay. For online participants: ensure you have a stable internet connection and the necessary development environment set up."
      },
      { 
        question: "Is there a registration fee?", 
        answer: "No, participation is completely free thanks to our generous sponsors. We provide all the resources you need to participate, including meals, snacks, and access to cloud computing resources."
      },
      { 
        question: "Will food be provided?", 
        answer: "Yes, meals and snacks will be provided for in-person participants throughout the event. We accommodate various dietary restrictions - please indicate your needs during registration."
      },
      { 
        question: "Can I work on a pre-existing project?", 
        answer: "No, all projects must be started during the hackathon, though you can plan ideas beforehand. You may use existing libraries and frameworks, but the specific implementation must be new."
      },
      { 
        question: "Do I need to have AI/ML experience?", 
        answer: "While some experience is helpful, we welcome participants of all skill levels. We'll have workshops and mentors to help you get started with AI/ML concepts and tools."
      },
      { 
        question: "How will projects be judged?", 
        answer: "Projects will be evaluated based on innovation (25%), technical complexity (25%), practical application (25%), and presentation quality (25%). Our panel of expert judges will review all submissions."
      },
      { 
        question: "Can I participate remotely?", 
        answer: "Yes, this is a hybrid event. Remote participants will have access to all workshops via livestream and can collaborate with team members virtually. We use Discord for communication."
      },
      { 
        question: "What happens to my project after the hackathon?", 
        answer: "You retain full ownership of your project. We encourage teams to continue developing their ideas after the event, and our sponsors may offer incubation opportunities for promising projects."
      },
      { 
        question: "Will there be prizes for runners-up?", 
        answer: "Yes, in addition to the main prizes, we have category prizes for Best UI/UX, Most Innovative Use of AI, Best Social Impact, and Audience Choice Award."
      }
    ],
    resources: [
      { title: "Getting Started with TensorFlow", url: "https://www.tensorflow.org/tutorials", type: "tutorial" },
      { title: "OpenAI API Documentation", url: "https://platform.openai.com/docs/", type: "documentation" },
      { title: "Dataset Repository", url: "https://www.kaggle.com/datasets", type: "dataset" },
      { title: "AI Ethics Guidelines", url: "https://example.com/ai-ethics", type: "guidelines" },
      { title: "PyTorch Tutorials", url: "https://pytorch.org/tutorials/", type: "tutorial" },
      { title: "Hugging Face Transformers", url: "https://huggingface.co/docs/transformers/", type: "documentation" },
      { title: "Google Cloud AI Platform", url: "https://cloud.google.com/ai-platform", type: "platform" },
      { title: "Computer Vision Datasets", url: "https://paperswithcode.com/datasets?task=computer-vision", type: "dataset" }
    ],
    created_at: "2023-10-01T00:00:00Z",
    updated_at: "2023-10-01T00:00:00Z"
  },
  {
    id: "2",
    title: "Blockchain Revolution Hackathon",
    description: "Explore the future of decentralized applications and blockchain technology. Create innovative solutions using blockchain, smart contracts, and web3 technologies.",
    image_url: "/blockchain-hackathon.png",
    start_date: "2023-11-10",
    end_date: "2023-11-12",
    location: "New York, NY",
    type: "in-person",
    format: "competitive",
    themes: ["Blockchain", "Cryptocurrency", "Smart Contracts", "DeFi", "NFTs", "Web3"],
    max_participants: 300,
    current_participants: 275,
    status: "ongoing",
    prize_amount: 30000,
    skill_level: "advanced",
    eligibility: "College students and professionals",
    rules: [
      "Teams must consist of 2-5 members",
      "All code must be written during the hackathon",
      "Projects must use blockchain technology",
      "Smart contracts must be deployed to a testnet",
      "Teams must submit a working demo and source code",
      "Participants must adhere to the code of conduct"
    ],
    schedule: [
      { time: "Nov 10, 9:00 AM", activity: "Registration & Check-in" },
      { time: "Nov 10, 10:00 AM", activity: "Opening Ceremony" },
      { time: "Nov 10, 11:00 AM", activity: "Hacking Begins" },
      { time: "Nov 10, 12:30 PM", activity: "Lunch" },
      { time: "Nov 10, 2:00 PM", activity: "Workshop: Smart Contract Development" },
      { time: "Nov 10, 6:00 PM", activity: "Dinner" },
      { time: "Nov 11, 9:00 AM", activity: "Breakfast" },
      { time: "Nov 11, 2:00 PM", activity: "Mentor Sessions" },
      { time: "Nov 11, 6:00 PM", activity: "Dinner" },
      { time: "Nov 12, 9:00 AM", activity: "Breakfast" },
      { time: "Nov 12, 11:00 AM", activity: "Hacking Ends" },
      { time: "Nov 12, 12:00 PM", activity: "Lunch" },
      { time: "Nov 12, 1:00 PM", activity: "Project Presentations" },
      { time: "Nov 12, 4:00 PM", activity: "Judging" },
      { time: "Nov 12, 5:30 PM", activity: "Awards Ceremony" }
    ],
    judges: [
      { name: "Alex Johnson", title: "Blockchain Architect", organization: "Ethereum Foundation", image_url: "/placeholder-user.jpg" },
      { name: "Sophia Lee", title: "DeFi Researcher", organization: "Chainlink Labs", image_url: "/placeholder-user.jpg" },
      { name: "Marcus Williams", title: "Crypto VC Partner", organization: "Blockchain Capital", image_url: "/placeholder-user.jpg" }
    ],
    faq: [
      { question: "Do I need blockchain experience?", answer: "Yes, this hackathon is designed for participants with prior blockchain development experience." },
      { question: "Which blockchain should we build on?", answer: "You can choose any blockchain platform (Ethereum, Solana, Polygon, etc.) but must deploy to a testnet." },
      { question: "Will there be technical support?", answer: "Yes, we'll have mentors from major blockchain platforms to help with technical issues." }
    ],
    resources: [
      { title: "Solidity Documentation", url: "https://docs.soliditylang.org/", type: "documentation" },
      { title: "Web3.js Guide", url: "https://web3js.readthedocs.io/", type: "documentation" },
      { title: "Ethereum Development Tutorials", url: "https://ethereum.org/en/developers/tutorials/", type: "tutorial" }
    ],
    created_at: "2023-09-15T00:00:00Z",
    updated_at: "2023-09-15T00:00:00Z"
  },
  {
    id: "3",
    title: "Sustainable Tech Solutions",
    description: "Develop innovative technology solutions to address environmental challenges and promote sustainability.",
    image_url: "/sustainability-dashboard.png",
    start_date: "2023-10-05",
    end_date: "2023-10-07",
    location: "Virtual Event",
    type: "online",
    format: "learning",
    themes: ["Sustainability", "Clean Energy", "Climate Tech", "Conservation", "Smart Cities"],
    max_participants: 1000,
    current_participants: 750,
    status: "past",
    prize_amount: 15000,
    skill_level: "beginner",
    eligibility: "Open to everyone",
    rules: [
      "Teams must consist of 1-5 members",
      "Projects must address a sustainability challenge",
      "Solutions should be technology-focused",
      "Teams must submit a working prototype or detailed proposal",
      "Participants must adhere to the code of conduct"
    ],
    schedule: [
      { time: "Oct 5, 9:00 AM", activity: "Virtual Check-in" },
      { time: "Oct 5, 10:00 AM", activity: "Opening Ceremony" },
      { time: "Oct 5, 11:00 AM", activity: "Hacking Begins" },
      { time: "Oct 5, 2:00 PM", activity: "Workshop: Climate Data APIs" },
      { time: "Oct 6, 10:00 AM", activity: "Mentor Sessions" },
      { time: "Oct 6, 2:00 PM", activity: "Workshop: Sustainable Design" },
      { time: "Oct 7, 10:00 AM", activity: "Submission Deadline" },
      { time: "Oct 7, 1:00 PM", activity: "Project Presentations" },
      { time: "Oct 7, 4:00 PM", activity: "Awards Ceremony" }
    ],
    judges: [
      { name: "Dr. Emma Green", title: "Environmental Scientist", organization: "Climate Research Institute", image_url: "/placeholder-user.jpg" },
      { name: "David Park", title: "Sustainability Director", organization: "GreenTech Innovations", image_url: "/placeholder-user.jpg" },
      { name: "Olivia Martinez", title: "Clean Energy Investor", organization: "Sustainable Ventures", image_url: "/placeholder-user.jpg" }
    ],
    faq: [
      { question: "Do I need to be an environmental expert?", answer: "No, we welcome participants from all backgrounds. What's important is your passion for sustainability and your technical skills." },
      { question: "Can I work on an existing project?", answer: "You can adapt an existing project if it specifically addresses the hackathon themes and significant new work is done during the event." },
      { question: "How will virtual collaboration work?", answer: "We'll use Discord for team communication and provide virtual collaboration tools for all participants." }
    ],
    resources: [
      { title: "Climate Data API", url: "https://data.gov/climate/", type: "api" },
      { title: "Sustainable Development Goals", url: "https://sdgs.un.org/goals", type: "reference" },
      { title: "Environmental Datasets", url: "https://www.kaggle.com/tags/environment", type: "dataset" }
    ],
    created_at: "2023-08-20T00:00:00Z",
    updated_at: "2023-08-20T00:00:00Z"
  },
  {
    id: "4",
    title: "Mobile App Innovation Challenge",
    description: "Create the next generation of mobile applications that solve real user problems and provide exceptional experiences.",
    image_url: "/placeholder-logo.svg",
    start_date: "2024-01-20",
    end_date: "2024-01-22",
    location: "Austin, TX",
    type: "hybrid",
    format: "competitive",
    themes: ["Mobile Development", "UX/UI", "App Innovation", "Cross-Platform", "Progressive Web Apps"],
    max_participants: 400,
    current_participants: 120,
    status: "upcoming",
    prize_amount: 20000,
    skill_level: "intermediate",
    eligibility: "Open to teams of 2-5 developers",
    rules: [
      "Teams must consist of 2-5 members",
      "Apps must be developed during the hackathon",
      "Solutions must be mobile-first",
      "Teams must submit a working prototype",
      "Apps will be judged on innovation, design, and functionality",
      "Participants must adhere to the code of conduct"
    ],
    schedule: [
      { time: "Jan 20, 9:00 AM", activity: "Registration & Check-in" },
      { time: "Jan 20, 10:00 AM", activity: "Opening Ceremony" },
      { time: "Jan 20, 11:00 AM", activity: "Hacking Begins" },
      { time: "Jan 20, 2:00 PM", activity: "Workshop: Mobile UX Design" },
      { time: "Jan 21, 10:00 AM", activity: "Mentor Sessions" },
      { time: "Jan 21, 2:00 PM", activity: "Workshop: App Performance" },
      { time: "Jan 22, 11:00 AM", activity: "Hacking Ends" },
      { time: "Jan 22, 1:00 PM", activity: "Project Presentations" },
      { time: "Jan 22, 5:00 PM", activity: "Awards Ceremony" }
    ],
    judges: [
      { name: "Lisa Chen", title: "Mobile Product Manager", organization: "AppWorks", image_url: "/placeholder-user.jpg" },
      { name: "Ryan Taylor", title: "UX Director", organization: "Design Forward", image_url: "/placeholder-user.jpg" },
      { name: "Jamal Washington", title: "Mobile Developer Advocate", organization: "Google", image_url: "/placeholder-user.jpg" }
    ],
    faq: [
      { question: "What platforms can we develop for?", answer: "You can develop for iOS, Android, or create cross-platform applications. Progressive web apps are also acceptable." },
      { question: "Do we need to bring our own devices?", answer: "Yes, please bring your development devices and any testing devices you'll need." },
      { question: "Will there be API access provided?", answer: "Yes, we'll provide access to various APIs for mapping, payments, social integration, and more." }
    ],
    resources: [
      { title: "Flutter Documentation", url: "https://flutter.dev/docs", type: "documentation" },
      { title: "React Native Guides", url: "https://reactnative.dev/docs/getting-started", type: "tutorial" },
      { title: "Mobile UX Design Principles", url: "https://material.io/design", type: "guidelines" }
    ],
    created_at: "2023-10-10T00:00:00Z",
    updated_at: "2023-10-10T00:00:00Z"
  },
  {
    id: "5",
    title: "Healthcare Tech Hackathon",
    description: "Develop innovative solutions to improve healthcare delivery, patient outcomes, and medical technology.",
    image_url: "/placeholder-logo.svg",
    start_date: "2023-11-25",
    end_date: "2023-11-27",
    location: "Boston, MA",
    type: "in-person",
    format: "community",
    themes: ["Healthcare", "MedTech", "Patient Care", "Health Data", "Telemedicine"],
    max_participants: 250,
    current_participants: 180,
    status: "upcoming",
    prize_amount: 35000,
    skill_level: "all-levels",
    eligibility: "Healthcare professionals and developers",
    rules: [
      "Teams must include at least one healthcare professional",
      "Solutions must address a real healthcare challenge",
      "Projects must comply with health data privacy regulations",
      "Teams must submit a working prototype and presentation",
      "Participants must adhere to the code of conduct"
    ],
    schedule: [
      { time: "Nov 25, 8:30 AM", activity: "Registration & Check-in" },
      { time: "Nov 25, 9:30 AM", activity: "Opening Ceremony" },
      { time: "Nov 25, 10:30 AM", activity: "Problem Statement Presentations" },
      { time: "Nov 25, 11:30 AM", activity: "Team Formation" },
      { time: "Nov 25, 12:30 PM", activity: "Lunch" },
      { time: "Nov 25, 1:30 PM", activity: "Hacking Begins" },
      { time: "Nov 25, 3:00 PM", activity: "Workshop: Health Data APIs" },
      { time: "Nov 25, 6:00 PM", activity: "Dinner" },
      { time: "Nov 26, 9:00 AM", activity: "Breakfast" },
      { time: "Nov 26, 10:00 AM", activity: "Mentor Sessions" },
      { time: "Nov 26, 12:30 PM", activity: "Lunch" },
      { time: "Nov 26, 2:00 PM", activity: "Workshop: Medical Device Integration" },
      { time: "Nov 26, 6:00 PM", activity: "Dinner" },
      { time: "Nov 27, 9:00 AM", activity: "Breakfast" },
      { time: "Nov 27, 11:00 AM", activity: "Hacking Ends" },
      { time: "Nov 27, 12:00 PM", activity: "Lunch" },
      { time: "Nov 27, 1:00 PM", activity: "Project Presentations" },
      { time: "Nov 27, 4:00 PM", activity: "Judging" },
      { time: "Nov 27, 5:30 PM", activity: "Awards Ceremony" }
    ],
    judges: [
      { name: "Dr. Robert Chen", title: "Chief Medical Officer", organization: "HealthTech Innovations", image_url: "/placeholder-user.jpg" },
      { name: "Dr. Maria Rodriguez", title: "Director of Digital Health", organization: "Boston Medical Center", image_url: "/placeholder-user.jpg" },
      { name: "Thomas Lee", title: "Healthcare VC Partner", organization: "Medical Ventures", image_url: "/placeholder-user.jpg" },
      { name: "Dr. Sarah Johnson", title: "Professor of Biomedical Engineering", organization: "MIT", image_url: "/placeholder-user.jpg" }
    ],
    faq: [
      { question: "Do I need a medical background?", answer: "Teams should have at least one member with healthcare experience, but we welcome participants from all backgrounds." },
      { question: "Will there be patient data available?", answer: "We'll provide anonymized healthcare datasets that comply with privacy regulations for testing your solutions." },
      { question: "Can I pitch my own healthcare problem?", answer: "Yes, participants can propose their own healthcare challenges during the problem statement session." },
      { question: "Are there specific focus areas?", answer: "We're particularly interested in solutions for preventive care, remote monitoring, healthcare access, and clinical workflow optimization." }
    ],
    resources: [
      { title: "FHIR API Documentation", url: "https://www.hl7.org/fhir/", type: "documentation" },
      { title: "Healthcare Datasets", url: "https://healthdata.gov/", type: "dataset" },
      { title: "Medical Device Integration Guide", url: "https://example.com/medical-device-integration", type: "guidelines" },
      { title: "Telemedicine Best Practices", url: "https://example.com/telemedicine-guide", type: "reference" }
    ],
    created_at: "2023-09-25T00:00:00Z",
    updated_at: "2023-09-25T00:00:00Z"
  }
]