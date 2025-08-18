import { NextRequest, NextResponse } from 'next/server'
import { createServerSupabaseClient } from '@/lib/supabase'

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const supabase = createServerSupabaseClient()
  
  try {
    const { user_id, team_id } = await request.json()

    // Check if user is already participating
    const { data: existing } = await supabase
      .from('hackathon_participants')
      .select('id')
      .eq('hackathon_id', params.id)
      .eq('user_id', user_id)
      .single()

    if (existing) {
      return NextResponse.json(
        { error: 'User already participating in this hackathon' },
        { status: 400 }
      )
    }

    // Add participant
    const { data, error } = await supabase
      .from('hackathon_participants')
      .insert([{
        hackathon_id: params.id,
        user_id,
        team_id: team_id || null
      }])
      .select()
      .single()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    // Update participant count
    await supabase.rpc('increment_hackathon_participants', {
      hackathon_id: params.id
    })

    return NextResponse.json(data, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to join hackathon' },
      { status: 500 }
    )
  }
}
