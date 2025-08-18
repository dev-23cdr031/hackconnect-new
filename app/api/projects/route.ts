import { NextRequest, NextResponse } from 'next/server'
import { createServerSupabaseClient } from '@/lib/supabase'

export async function GET(request: NextRequest) {
  const supabase = createServerSupabaseClient()
  const { searchParams } = new URL(request.url)
  
  const user_id = searchParams.get('user_id')
  const hackathon_id = searchParams.get('hackathon_id')
  const team_id = searchParams.get('team_id')

  try {
    let query = supabase
      .from('projects')
      .select(`
        *,
        hackathon:hackathons(*),
        team:teams(*),
        user:users(*)
      `)
      .order('created_at', { ascending: false })

    if (user_id) {
      query = query.eq('user_id', user_id)
    }

    if (hackathon_id) {
      query = query.eq('hackathon_id', hackathon_id)
    }

    if (team_id) {
      query = query.eq('team_id', team_id)
    }

    const { data, error } = await query

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json(data)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch projects' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  const supabase = createServerSupabaseClient()
  
  try {
    const body = await request.json()
    const { data, error } = await supabase
      .from('projects')
      .insert([body])
      .select(`
        *,
        hackathon:hackathons(*),
        team:teams(*),
        user:users(*)
      `)
      .single()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json(data, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create project' },
      { status: 500 }
    )
  }
}
