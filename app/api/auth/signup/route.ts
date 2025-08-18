import { type NextRequest, NextResponse } from "next/server"
import { createServerSupabaseClient } from "@/lib/supabase"

export async function POST(request: NextRequest) {
  const supabase = createServerSupabaseClient()

  try {
    const body = await request.json()
    const { name, email, password, bio, location, experienceLevel } = body

    // Basic validation
    if (!name || !email || !password) {
      return NextResponse.json({ error: "Name, email and password are required" }, { status: 400 })
    }

    // Check if user already exists
    const { data: existingUser } = await supabase.from("users").select("id").eq("email", email.toLowerCase()).single()

    if (existingUser) {
      return NextResponse.json({ error: "User with this email already exists" }, { status: 409 })
    }

    // Create new user - only using columns that exist in the database
    const { data: newUser, error: createError } = await supabase
      .from("users")
      .insert([
        {
          name: name.trim(),
          email: email.toLowerCase(),
          bio: bio || "New HackConnect user",
          title: experienceLevel || "Developer", // Using title field for experience level
          skills: ["JavaScript", "React"], // Default skills
          github_url: "",
          linkedin_url: "",
          portfolio_url: "",
        },
      ])
      .select()
      .single()

    if (createError) {
      console.error("Create user error:", createError)
      return NextResponse.json({ error: "Failed to create user account" }, { status: 500 })
    }

    return NextResponse.json({
      success: true,
      user: newUser,
      message: "Account created successfully",
    })
  } catch (error) {
    console.error("Signup error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
