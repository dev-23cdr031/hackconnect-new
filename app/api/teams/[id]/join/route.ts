import { NextRequest, NextResponse } from 'next/server'
import { createServerSupabaseClient } from '@/lib/supabase'

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const supabase = createServerSupabaseClient()
  
  try {
    const { user_id } = await request.json()

    // Check if team has space
    const { data: team } = await supabase
      .from('teams')
      .select('max_members, current_members')
      .eq('id', params.id)
      .single()

    if (!team) {
      return NextResponse.json({ error: 'Team not found' }, { status: 404 })
    }

    if (team.current_members >= team.max_members) {
      return NextResponse.json({ error: 'Team is full' }, { status: 400 })
    }

    // Check if user is already a member
    const { data: existing } = await supabase
      .from('team_members')
      .select('id')
      .eq('team_id', params.id)
      .eq('user_id', user_id)
      .single()

    if (existing) {
      return NextResponse.json(
        { error: 'User already in team' },
        { status: 400 }
      )
    }

    // Add team member
    const { data, error } = await supabase
      .from('team_members')
      .insert([{
        team_id: params.id,
        user_id,
        role: 'member'
      }])
      .select()
      .single()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    // Update member count
    await supabase
      .from('teams')
      .update({ 
        current_members: team.current_members + 1,
        updated_at: new Date().toISOString()
      })
      .eq('id', params.id)

    return NextResponse.json(data, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to join team' },
      { status: 500 }
    )
  }
}
