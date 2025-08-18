import { NextRequest, NextResponse } from 'next/server'
import { createServerSupabaseClient } from '@/lib/supabase'

export async function GET(request: NextRequest) {
  const supabase = createServerSupabaseClient()
  const { searchParams } = new URL(request.url)
  
  const hackathon_id = searchParams.get('hackathon_id')
  const user_id = searchParams.get('user_id')
  const status = searchParams.get('status')

  try {
    let query = supabase
      .from('teams')
      .select(`
        *,
        hackathon:hackathons(*),
        leader:users!teams_leader_id_fkey(*)
      `)
      .order('created_at', { ascending: false })

    if (hackathon_id) {
      query = query.eq('hackathon_id', hackathon_id)
    }

    if (status) {
      query = query.eq('status', status)
    }

    // Only filter by user if specifically requested
    if (user_id) {
      // Get teams where user is leader or member
      const { data: userTeams } = await supabase
        .from('team_members')
        .select('team_id')
        .eq('user_id', user_id)
      
      const teamIds = userTeams?.map(tm => tm.team_id) || []
      
      if (teamIds.length > 0) {
        query = query.in('id', teamIds)
      } else {
        // Return empty array if user has no teams
        return NextResponse.json([])
      }
    }

    const { data, error } = await query

    if (error) {
      console.error('Supabase error:', error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    // Get team members for each team
    const teamsWithMembers = await Promise.all(
      (data || []).map(async (team) => {
        const { data: members } = await supabase
          .from('team_members')
          .select(`
            user:users(*)
          `)
          .eq('team_id', team.id)
        
        return {
          ...team,
          members: members?.map(m => m.user) || []
        }
      })
    )

    return NextResponse.json(teamsWithMembers)
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch teams' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  const supabase = createServerSupabaseClient()
  
  try {
    const body = await request.json()
    
    // Create team
    const { data: team, error: teamError } = await supabase
      .from('teams')
      .insert([body])
      .select()
      .single()

    if (teamError) {
      return NextResponse.json({ error: teamError.message }, { status: 500 })
    }

    // Add leader as team member
    const { error: memberError } = await supabase
      .from('team_members')
      .insert([{
        team_id: team.id,
        user_id: body.leader_id,
        role: 'leader'
      }])

    if (memberError) {
      return NextResponse.json({ error: memberError.message }, { status: 500 })
    }

    return NextResponse.json(team, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create team' },
      { status: 500 }
    )
  }
}
