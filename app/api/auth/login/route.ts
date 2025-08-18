import { type NextRequest, NextResponse } from "next/server"
import { createServerSupabaseClient } from "@/lib/supabase"

export async function POST(request: NextRequest) {
  const supabase = createServerSupabaseClient()

  try {
    const body = await request.json()
    const { email, password } = body

    // Basic validation
    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required" }, { status: 400 })
    }

    // Check if user exists in database
    const { data: user, error: userError } = await supabase
      .from("users")
      .select("*")
      .eq("email", email.toLowerCase())
      .single()

    if (userError || !user) {
      // If user doesn't exist, create a new one (for demo purposes)
      const { data: newUser, error: createError } = await supabase
        .from("users")
        .insert([
          {
            name: email.split("@")[0], // Use email prefix as name
            email: email.toLowerCase(),
            bio: "New HackConnect user",
            title: "Developer",
            skills: ["JavaScript", "React"],
            github_url: "",
            linkedin_url: "",
            portfolio_url: "",
          },
        ])
        .select()
        .single()

      if (createError) {
        console.error("Create user error:", createError)
        return NextResponse.json({ error: "Login failed" }, { status: 401 })
      }

      return NextResponse.json({
        success: true,
        user: newUser,
        message: "Login successful",
      })
    }

    // User exists, return user data
    return NextResponse.json({
      success: true,
      user: user,
      message: "Login successful",
    })
  } catch (error) {
    console.error("Login error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
