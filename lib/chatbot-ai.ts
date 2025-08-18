interface ChatbotResponse {
  message: string
  suggestions?: string[]
  actions?: Array<{
    label: string
    action: string
    url?: string
  }>
}

export class ChatbotAI {
  private static responses = {
    greetings: [
      "Hello! 👋 I'm HackBot, your AI assistant. How can I help you today?",
      "Hi there! 🤖 Ready to help you with hackathons, teams, and coding!",
      "Hey! 👨‍💻 What can I assist you with on HackConnect?",
    ],

    teamHelp: [
      "I can help you find the perfect team! What skills are you looking for?",
      "Team formation is my specialty! Tell me about your project or hackathon.",
      "Looking for teammates? I can match you based on skills and interests!",
    ],

    hackathonHelp: [
      "There are amazing hackathons happening! What type interests you most?",
      "I can help you discover hackathons by theme, location, or difficulty level!",
      "Ready to compete? Let me find hackathons that match your skills!",
    ],

    skillsHelp: [
      "Skills are crucial for team matching! What technologies do you work with?",
      "I can help you showcase your skills or find teams that need them!",
      "Tell me about your technical background - I'll help optimize your profile!",
    ],

    projectHelp: [
      "Project ideas are exciting! What kind of solution are you thinking about?",
      "I can help brainstorm project concepts or find similar successful projects!",
      "Need inspiration? I know about trending technologies and problem areas!",
    ],

    encouragement: [
      "You've got this! 💪 Every expert was once a beginner.",
      "Great question! 🌟 Learning and asking questions is how we grow.",
      "That's the spirit! 🚀 Innovation starts with curiosity.",
      "Awesome! 🎉 You're on the right track to building something amazing!",
    ],

    tips: [
      "💡 Pro tip: Clear communication is key to successful team collaboration!",
      "🎯 Remember: Focus on solving real problems that matter to people.",
      "⚡ Quick tip: Start small, iterate fast, and gather feedback early!",
      "🔥 Success tip: Diverse teams often create the most innovative solutions!",
    ],
  }

  private static keywords = {
    greetings: ["hello", "hi", "hey", "good morning", "good afternoon", "good evening", "sup", "yo"],
    team: ["team", "teammate", "partner", "collaborate", "join", "group", "member"],
    hackathon: ["hackathon", "competition", "contest", "event", "challenge"],
    skills: ["skill", "technology", "programming", "coding", "language", "framework", "tool"],
    project: ["project", "idea", "build", "create", "develop", "app", "website", "solution"],
    help: ["help", "assist", "support", "guide", "how", "what", "where", "when", "why"],
    thanks: ["thank", "thanks", "appreciate", "grateful"],
    positive: ["awesome", "great", "amazing", "cool", "nice", "good", "excellent"],
    negative: ["problem", "issue", "error", "bug", "stuck", "confused", "difficult", "hard"],
  }

  static async generateResponse(message: string, context?: any): Promise<ChatbotResponse> {
    const lowerMessage = message.toLowerCase()

    // Detect intent based on keywords
    const intent = this.detectIntent(lowerMessage)

    // Generate contextual response
    let response: ChatbotResponse

    switch (intent) {
      case "greeting":
        response = this.getGreetingResponse()
        break
      case "team":
        response = this.getTeamResponse(lowerMessage)
        break
      case "hackathon":
        response = this.getHackathonResponse(lowerMessage)
        break
      case "skills":
        response = this.getSkillsResponse(lowerMessage)
        break
      case "project":
        response = this.getProjectResponse(lowerMessage)
        break
      case "thanks":
        response = this.getThanksResponse()
        break
      case "positive":
        response = this.getPositiveResponse()
        break
      case "negative":
        response = this.getNegativeResponse(lowerMessage)
        break
      default:
        response = this.getDefaultResponse(lowerMessage)
    }

    // Add random tips occasionally
    if (Math.random() < 0.3) {
      response.message += "\n\n" + this.getRandomTip()
    }

    return response
  }

  private static detectIntent(message: string): string {
    for (const [intent, keywords] of Object.entries(this.keywords)) {
      if (keywords.some((keyword) => message.includes(keyword))) {
        return intent
      }
    }
    return "default"
  }

  private static getGreetingResponse(): ChatbotResponse {
    return {
      message: this.getRandomResponse("greetings"),
      suggestions: ["Find teams", "Browse hackathons", "Get tips", "Help with skills"],
      actions: [
        { label: "Find Teams", action: "find_teams", url: "/teams/find" },
        { label: "Browse Hackathons", action: "browse_hackathons", url: "/hackathons" },
      ],
    }
  }

  private static getTeamResponse(message: string): ChatbotResponse {
    const responses = [
      "Great! Team collaboration is the heart of successful hackathons. Are you looking to join an existing team or create your own?",
      "Teams make everything better! 👥 What kind of project or hackathon are you interested in?",
      "Perfect! I can help you find teammates with complementary skills. What's your technical background?",
    ]

    let suggestions = ["Find existing teams", "Create new team", "View my skills"]

    if (message.includes("create") || message.includes("start")) {
      suggestions = ["Create team guide", "Team building tips", "Find hackathons"]
    } else if (message.includes("join") || message.includes("find")) {
      suggestions = ["Browse teams", "Filter by skills", "Filter by hackathon"]
    }

    return {
      message: responses[Math.floor(Math.random() * responses.length)],
      suggestions,
      actions: [
        { label: "Find Teams", action: "find_teams", url: "/teams/find" },
        { label: "Create Team", action: "create_team", url: "/teams/create" },
      ],
    }
  }

  private static getHackathonResponse(message: string): ChatbotResponse {
    const responses = [
      "Hackathons are amazing for learning and building! 🏆 What type of challenges interest you most?",
      "There are so many exciting hackathons happening! Are you interested in AI, web development, mobile apps, or something else?",
      "Perfect timing! Hackathons are great for networking and skill building. What's your experience level?",
    ]

    return {
      message: responses[Math.floor(Math.random() * responses.length)],
      suggestions: ["Browse all hackathons", "AI hackathons", "Web development", "Mobile apps", "Beginner friendly"],
      actions: [{ label: "Explore Hackathons", action: "browse_hackathons", url: "/hackathons" }],
    }
  }

  private static getSkillsResponse(message: string): ChatbotResponse {
    const responses = [
      "Skills are your superpower! 💪 What technologies are you most comfortable with?",
      "Great question about skills! Are you looking to learn new ones or showcase existing expertise?",
      "Skills matching is crucial for team success! Tell me about your technical stack.",
    ]

    return {
      message: responses[Math.floor(Math.random() * responses.length)],
      suggestions: ["JavaScript", "Python", "React", "Node.js", "AI/ML", "UI/UX Design", "View all skills"],
      actions: [{ label: "Update Profile", action: "update_profile", url: "/profile" }],
    }
  }

  private static getProjectResponse(message: string): ChatbotResponse {
    const responses = [
      "Project ideas are exciting! 🚀 What problem are you passionate about solving?",
      "Building something new? That's awesome! What domain interests you most?",
      "Great! Projects are how we turn ideas into reality. What's your vision?",
    ]

    return {
      message: responses[Math.floor(Math.random() * responses.length)],
      suggestions: [
        "AI projects",
        "Web apps",
        "Mobile apps",
        "Social impact",
        "Fintech",
        "Healthcare",
        "Get inspiration",
      ],
    }
  }

  private static getThanksResponse(): ChatbotResponse {
    const responses = [
      "You're very welcome! 😊 Happy to help anytime!",
      "My pleasure! 🤖 That's what I'm here for!",
      "Glad I could help! 🌟 Feel free to ask anything else!",
    ]

    return {
      message: responses[Math.floor(Math.random() * responses.length)],
      suggestions: ["Ask another question", "Find teams", "Browse hackathons", "Get more tips"],
    }
  }

  private static getPositiveResponse(): ChatbotResponse {
    return {
      message: this.getRandomResponse("encouragement"),
      suggestions: ["Tell me more", "Get tips", "Find teams", "Browse hackathons"],
    }
  }

  private static getNegativeResponse(message: string): ChatbotResponse {
    const responses = [
      "I understand that can be frustrating. Let me help you work through this! What specific challenge are you facing?",
      "No worries, we all hit roadblocks! 💪 What part is giving you trouble?",
      "That's totally normal in development! Can you tell me more about what's not working?",
    ]

    return {
      message: responses[Math.floor(Math.random() * responses.length)],
      suggestions: ["Get help", "Find mentors", "Join study group", "Browse tutorials"],
      actions: [{ label: "Get Support", action: "get_support", url: "/contact" }],
    }
  }

  private static getDefaultResponse(message: string): ChatbotResponse {
    const responses = [
      "That's interesting! Tell me more about what you're working on.",
      "I'd love to help! Can you give me a bit more context?",
      "Great point! How can I assist you with that on HackConnect?",
      "What specific aspect would you like to explore?",
    ]

    // Try to extract topics from the message
    let suggestions = ["Tell me more", "Get help", "Find teams", "Browse hackathons"]

    if (message.includes("learn") || message.includes("tutorial")) {
      suggestions = ["Learning resources", "Find mentors", "Join study groups", "Practice projects"]
    } else if (message.includes("career") || message.includes("job")) {
      suggestions = ["Career advice", "Portfolio tips", "Networking", "Skill development"]
    }

    return {
      message: responses[Math.floor(Math.random() * responses.length)],
      suggestions,
    }
  }

  private static getRandomResponse(category: keyof typeof this.responses): string {
    const responses = this.responses[category]
    return responses[Math.floor(Math.random() * responses.length)]
  }

  private static getRandomTip(): string {
    return this.getRandomResponse("tips")
  }

  // Advanced response generation with context
  static async generateContextualResponse(
    message: string,
    userProfile?: any,
    teamContext?: any,
    conversationHistory?: string[],
  ): Promise<ChatbotResponse> {
    const baseResponse = await this.generateResponse(message)

    // Enhance response with context
    if (userProfile) {
      if (userProfile.skills && userProfile.skills.length > 0) {
        const skills = userProfile.skills.slice(0, 3).join(", ")
        baseResponse.message += `\n\nI see you have experience with ${skills}. That's valuable for many teams!`
      }
    }

    if (teamContext) {
      baseResponse.message += `\n\nBy the way, your team "${teamContext.name}" is doing great! Keep up the collaboration! 🚀`
    }

    return baseResponse
  }
}
