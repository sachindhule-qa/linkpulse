import { NextRequest } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { PLAN_LIMITS } from '@/types'

export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  const supabase = createClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()

  if (authError || !user) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { data: monitor, error } = await supabase
    .from('monitors')
    .select('*')
    .eq('id', params.id)
    .eq('user_id', user.id)
    .single()

  if (error || !monitor) {
    return Response.json({ error: 'Monitor not found' }, { status: 404 })
  }

  return Response.json({ monitor })
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const supabase = createClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()

  if (authError || !user) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = await req.json()
  const { name, is_active, interval_minutes } = body as {
    name?: string
    is_active?: boolean
    interval_minutes?: number
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('plan')
    .eq('id', user.id)
    .single()

  const plan = profile?.plan || 'free'
  const limits = PLAN_LIMITS[plan as keyof typeof PLAN_LIMITS]

  const updates: Record<string, unknown> = {}
  if (name !== undefined) updates.name = name.trim()
  if (is_active !== undefined) updates.is_active = is_active
  if (interval_minutes !== undefined) {
    updates.interval_minutes = plan === 'free' ? limits.interval : interval_minutes
  }

  const { data: monitor, error } = await supabase
    .from('monitors')
    .update(updates)
    .eq('id', params.id)
    .eq('user_id', user.id)
    .select()
    .single()

  if (error || !monitor) {
    return Response.json({ error: error?.message || 'Monitor not found' }, { status: 404 })
  }

  return Response.json({ monitor })
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  const supabase = createClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()

  if (authError || !user) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { error } = await supabase
    .from('monitors')
    .delete()
    .eq('id', params.id)
    .eq('user_id', user.id)

  if (error) {
    return Response.json({ error: error.message }, { status: 500 })
  }

  return Response.json({ success: true })
}
