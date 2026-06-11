import { createServiceClient } from '@/lib/supabase/server'
import { checkUrl } from '@/lib/checker'
import { sendWhatsAppDown, sendWhatsAppUp } from '@/lib/alerts/whatsapp'
import { sendEmailDown, sendEmailUp } from '@/lib/alerts/email'
import type { Plan } from '@/types'

export const dynamic = 'force-dynamic'
export const maxDuration = 60

interface ProfileData {
  email: string | null
  whatsapp_number: string | null
  plan: Plan
}

interface MonitorRow {
  id: string
  url: string
  last_status: string
  last_checked: string | null
  interval_minutes: number
  profiles: ProfileData | ProfileData[] | null
}

function getProfile(profiles: ProfileData | ProfileData[] | null): ProfileData | null {
  if (!profiles) return null
  return Array.isArray(profiles) ? profiles[0] ?? null : profiles
}

export async function GET(req: Request) {
  const authHeader = req.headers.get('authorization')
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const supabase = createServiceClient()
  const now = new Date()

  const { data: monitors, error } = await supabase
    .from('monitors')
    .select('id, url, last_status, last_checked, interval_minutes, profiles(email, whatsapp_number, plan)')
    .eq('is_active', true)

  if (error) {
    return Response.json({ error: error.message }, { status: 500 })
  }

  if (!monitors || monitors.length === 0) {
    return Response.json({ checked: 0 })
  }

  let checkedCount = 0

  await Promise.allSettled(
    (monitors as MonitorRow[]).map(async (monitor) => {
      if (monitor.last_checked) {
        const lastCheck = new Date(monitor.last_checked)
        const minutesPassed = (now.getTime() - lastCheck.getTime()) / 60000
        if (minutesPassed < monitor.interval_minutes) return
      }

      checkedCount++
      const result = await checkUrl(monitor.url)
      const timeStr = now.toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata' })

      await supabase.from('checks').insert({
        monitor_id: monitor.id,
        status: result.status,
        response_time: result.responseTime,
        status_code: result.statusCode,
      })

      if (result.status === 'down' && monitor.last_status !== 'down') {
        await supabase.from('incidents').insert({
          monitor_id: monitor.id,
          started_at: now.toISOString(),
        })

        const profile = getProfile(monitor.profiles)
        if (profile?.email) {
          try {
            await sendEmailDown(profile.email, monitor.url, timeStr)
          } catch (e) {
            console.error('Email down alert failed:', e)
          }
        }
        if (profile?.whatsapp_number && profile?.plan !== 'free') {
          try {
            await sendWhatsAppDown(profile.whatsapp_number, monitor.url, timeStr)
          } catch (e) {
            console.error('WhatsApp down alert failed:', e)
          }
        }
      }

      if (result.status === 'up' && monitor.last_status === 'down') {
        const { data: incident } = await supabase
          .from('incidents')
          .select('*')
          .eq('monitor_id', monitor.id)
          .eq('is_resolved', false)
          .order('started_at', { ascending: false })
          .limit(1)
          .single()

        if (incident) {
          const duration = Math.round(
            (now.getTime() - new Date(incident.started_at).getTime()) / 60000
          )
          await supabase
            .from('incidents')
            .update({
              resolved_at: now.toISOString(),
              duration_minutes: duration,
              is_resolved: true,
            })
            .eq('id', incident.id)

          const profile = getProfile(monitor.profiles)
          if (profile?.email) {
            try {
              await sendEmailUp(profile.email, monitor.url, duration)
            } catch (e) {
              console.error('Email up alert failed:', e)
            }
          }
          if (profile?.whatsapp_number && profile?.plan !== 'free') {
            try {
              await sendWhatsAppUp(profile.whatsapp_number, monitor.url, duration)
            } catch (e) {
              console.error('WhatsApp up alert failed:', e)
            }
          }
        }
      }

      const { data: recentChecks } = await supabase
        .from('checks')
        .select('status')
        .eq('monitor_id', monitor.id)
        .order('checked_at', { ascending: false })
        .limit(100)

      const uptimePercentage =
        recentChecks && recentChecks.length > 0
          ? (recentChecks.filter((c) => c.status === 'up').length / recentChecks.length) * 100
          : result.status === 'up'
            ? 100
            : 0

      await supabase
        .from('monitors')
        .update({
          last_status: result.status,
          last_checked: now.toISOString(),
          last_response_time: result.responseTime,
          uptime_percentage: Math.round(uptimePercentage * 100) / 100,
        })
        .eq('id', monitor.id)
    })
  )

  return Response.json({
    checked: checkedCount,
    total: monitors.length,
    timestamp: now.toISOString(),
  })
}
