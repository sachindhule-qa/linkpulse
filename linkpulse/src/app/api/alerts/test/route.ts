import { NextRequest } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { sendEmailDown } from '@/lib/alerts/email'
import { sendWhatsAppDown } from '@/lib/alerts/whatsapp'
import { PLAN_LIMITS } from '@/types'

export async function POST(req: NextRequest) {
  const supabase = createClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()

  if (authError || !user) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { type } = await req.json() as { type: 'email' | 'whatsapp' }

  const { data: profile } = await supabase
    .from('profiles')
    .select('email, whatsapp_number, plan')
    .eq('id', user.id)
    .single()

  if (!profile) {
    return Response.json({ error: 'Profile not found' }, { status: 404 })
  }

  const timeStr = new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata' })
  const testUrl = 'https://example.com'

  try {
    if (type === 'email') {
      if (!profile.email) {
        return Response.json({ error: 'No email on file' }, { status: 400 })
      }
      await sendEmailDown(profile.email, testUrl, timeStr)
      return Response.json({ success: true, message: 'Test email sent' })
    }

    if (type === 'whatsapp') {
      if (!PLAN_LIMITS[profile.plan as keyof typeof PLAN_LIMITS]?.whatsapp) {
        return Response.json({ error: 'WhatsApp alerts require Pro or Agency plan' }, { status: 403 })
      }
      if (!profile.whatsapp_number) {
        return Response.json({ error: 'No WhatsApp number on file' }, { status: 400 })
      }
      await sendWhatsAppDown(profile.whatsapp_number, testUrl, timeStr)
      return Response.json({ success: true, message: 'Test WhatsApp message sent' })
    }

    return Response.json({ error: 'Invalid alert type' }, { status: 400 })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to send test alert'
    return Response.json({ error: message }, { status: 500 })
  }
}
