import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { ChatbotWrapper } from "@/components/chatbot-wrapper"
import "./globals.css"
import { initializeDatabase } from "@/lib/init-database"

// Initialize database tables
initializeDatabase().catch(console.error)

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "HackConnect - Where Coders Collaborate",
  description: "The ultimate platform for hackathon discovery, team formation, and collaboration.",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
        <ChatbotWrapper />
      </body>
    </html>
  )
}
