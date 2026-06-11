import { NextRequest } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { PLAN_LIMITS } from '@/types'
import { generateSlug, normalizeUrl, validateUrl } from '@/lib/utils'

export async function GET() {
  const supabase = createClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()

  if (authError || !user) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { data: monitors, error } = await supabase
    .from('monitors')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  if (error) {
    return Response.json({ error: error.message }, { status: 500 })
  }

  return Response.json({ monitors })
}

export async function POST(req: NextRequest) {
  const supabase = createClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()

  if (authError || !user) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = await req.json()
  const { url, name, interval_minutes } = body as {
    url: string
    name?: string
    interval_minutes?: number
  }

  if (!url) {
    return Response.json({ error: 'URL is required' }, { status: 400 })
  }

  const normalizedUrl = normalizeUrl(url)
  if (!validateUrl(normalizedUrl)) {
    return Response.json({ error: 'Invalid URL. Must start with https://' }, { status: 400 })
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('plan')
    .eq('id', user.id)
    .single()

  const plan = profile?.plan || 'free'
  const limits = PLAN_LIMITS[plan as keyof typeof PLAN_LIMITS]

  const { count } = await supabase
    .from('monitors')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', user.id)

  if ((count ?? 0) >= limits.monitors) {
    return Response.json(
      { error: `Plan limit reached. Upgrade to add more than ${limits.monitors} monitor(s).` },
      { status: 403 }
    )
  }

  const interval = plan === 'free' ? limits.interval : (interval_minutes ?? limits.interval)
  const monitorName = name?.trim() || new URL(normalizedUrl).hostname
  const slug = generateSlug(monitorName, normalizedUrl)

  const { data: monitor, error } = await supabase
    .from('monitors')
    .insert({
      user_id: user.id,
      url: normalizedUrl,
      name: monitorName,
      slug,
      interval_minutes: interval,
    })
    .select()
    .single()

  if (error) {
    return Response.json({ error: error.message }, { status: 500 })
  }

  return Response.json({ monitor }, { status: 201 })
}
