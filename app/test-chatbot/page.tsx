"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ChatbotAI } from "@/lib/chatbot-ai"

export default function TestChatbotPage() {
  const [message, setMessage] = useState("")
  const [response, setResponse] = useState("")
  const [loading, setLoading] = useState(false)

  const testChatbot = async () => {
    if (!message.trim()) return
    
    setLoading(true)
    try {
      const result = await ChatbotAI.generateResponse(message)
      setResponse(result.message)
    } catch (error) {
      setResponse("Error: " + error)
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-center bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          🤖 Chatbot Test Page
        </h1>
        
        <div className="bg-gray-900 rounded-lg p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Test Questions to Try (1000+ Responses Available!):</h2>
          <div className="mb-4 p-4 bg-gradient-to-r from-purple-900/30 to-pink-900/30 rounded-lg border border-purple-700/50">
            <h3 className="text-lg font-semibold text-purple-300 mb-3">🎯 Custom Personalized Greetings</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <Button onClick={() => setMessage("hi")} className="text-left justify-start bg-purple-800/50 hover:bg-purple-700/50 border border-purple-600">
                👋 "hi" → "Hi Dev Dharrshan, Divyadharshini, Divakar! How are you?"
              </Button>
              <Button onClick={() => setMessage("hello")} className="text-left justify-start bg-pink-800/50 hover:bg-pink-700/50 border border-pink-600">
                🙏 "hello" → "Hi Thangarajan Sir, Yazlini Mam, Loganathan Sir! How are you?"
              </Button>
            </div>
            <p className="text-xs text-gray-400 mt-2">ONLY these exact messages will appear - no random greetings!</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
            <Button onClick={() => setMessage("Where is the AI hackathon happening?")} className="text-left justify-start bg-blue-900/30 hover:bg-blue-900/50">
              📍 Where is the AI hackathon happening?
            </Button>
            <Button onClick={() => setMessage("When are the upcoming hackathons?")} className="text-left justify-start bg-purple-900/30 hover:bg-purple-900/50">
              📅 When are the upcoming hackathons?
            </Button>
            <Button onClick={() => setMessage("How much can I win?")} className="text-left justify-start bg-green-900/30 hover:bg-green-900/50">
              💰 How much can I win?
            </Button>
            <Button onClick={() => setMessage("What is HackConnect?")} className="text-left justify-start bg-pink-900/30 hover:bg-pink-900/50">
              🚀 What is HackConnect?
            </Button>
            <Button onClick={() => setMessage("How do I register?")} className="text-left justify-start bg-yellow-900/30 hover:bg-yellow-900/50">
              📝 How do I register?
            </Button>
            <Button onClick={() => setMessage("Tell me about blockchain hackathons")} className="text-left justify-start bg-red-900/30 hover:bg-red-900/50">
              🔗 Tell me about blockchain hackathons
            </Button>
            <Button onClick={() => setMessage("I need motivation")} className="text-left justify-start bg-orange-900/30 hover:bg-orange-900/50">
              ✨ I need motivation
            </Button>
            <Button onClick={() => setMessage("How do I find teammates?")} className="text-left justify-start bg-teal-900/30 hover:bg-teal-900/50">
              👥 How do I find teammates?
            </Button>
            <Button onClick={() => setMessage("What technologies should I use?")} className="text-left justify-start bg-indigo-900/30 hover:bg-indigo-900/50">
              💻 What technologies should I use?
            </Button>
            <Button onClick={() => setMessage("Give me project ideas")} className="text-left justify-start bg-cyan-900/30 hover:bg-cyan-900/50">
              💡 Give me project ideas
            </Button>
            <Button onClick={() => setMessage("Tell me about mobile development")} className="text-left justify-start bg-lime-900/30 hover:bg-lime-900/50">
              📱 Tell me about mobile development
            </Button>
            <Button onClick={() => setMessage("How do I network at hackathons?")} className="text-left justify-start bg-rose-900/30 hover:bg-rose-900/50">
              🤝 How do I network at hackathons?
            </Button>
            <Button onClick={() => setMessage("What about sustainability hackathons?")} className="text-left justify-start bg-emerald-900/30 hover:bg-emerald-900/50">
              🌱 What about sustainability hackathons?
            </Button>
            <Button onClick={() => setMessage("I'm interested in healthcare tech")} className="text-left justify-start bg-violet-900/30 hover:bg-violet-900/50">
              🏥 I'm interested in healthcare tech
            </Button>
            <Button onClick={() => setMessage("Tell me about fintech projects")} className="text-left justify-start bg-amber-900/30 hover:bg-amber-900/50">
              💳 Tell me about fintech projects
            </Button>
          </div>
          <div className="text-center text-gray-400 text-sm">
            Try asking about: locations, dates, prizes, teams, technologies, project ideas, motivation, networking, learning, business advice, and much more!
          </div>
        </div>

        <div className="bg-gray-900 rounded-lg p-6">
          <div className="flex gap-3 mb-4">
            <Input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask me anything about HackConnect..."
              className="flex-1 bg-gray-800 border-gray-700 text-white"
              onKeyPress={(e) => e.key === 'Enter' && testChatbot()}
            />
            <Button 
              onClick={testChatbot} 
              disabled={loading || !message.trim()}
              className="bg-blue-600 hover:bg-blue-700"
            >
              {loading ? "..." : "Ask"}
            </Button>
          </div>

          {response && (
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <div className="text-gray-100 whitespace-pre-wrap">{response}</div>
            </div>
          )}
        </div>

        <div className="mt-8">
          <div className="bg-gray-900 rounded-lg p-6 mb-6">
            <h3 className="text-xl font-semibold mb-4 text-center">🎤 Voice Features</h3>
            <div className="text-center space-y-4">
              <p className="text-gray-300">
                Your chatbot now speaks with a <span className="text-pink-400 font-semibold">female voice</span>! 
                Bot responses will be automatically spoken aloud.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="bg-gray-800 p-4 rounded-lg">
                  <h4 className="font-semibold text-blue-400 mb-2">🔊 Voice Controls</h4>
                  <ul className="text-gray-300 space-y-1">
                    <li>• Volume button in chatbot header</li>
                    <li>• Toggle voice on/off</li>
                    <li>• Stop speaking button</li>
                    <li>• Voice settings in chatbot menu</li>
                  </ul>
                </div>
                <div className="bg-gray-800 p-4 rounded-lg">
                  <h4 className="font-semibold text-purple-400 mb-2">🎵 Voice Features</h4>
                  <ul className="text-gray-300 space-y-1">
                    <li>• Clean text processing (no emojis)</li>
                    <li>• Optimized speech rate & pitch</li>
                    <li>• Visual speaking indicators</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          </div>

          <div className="text-center">
            <p className="text-gray-400 mb-4">
              The chatbot appears in the bottom-right corner of all pages with voice enabled!
              <br />
              <span className="text-xs text-gray-500">
                Note: Voice features are only available on desktop browsers.
              </span>
            </p>
            <Button asChild className="bg-gradient-to-r from-purple-600 to-blue-600">
              <a href="/">← Back to Home</a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
