import { Resend } from 'resend'

function getResend() {
  if (!process.env.RESEND_API_KEY) {
    return null
  }
  return new Resend(process.env.RESEND_API_KEY)
}

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://linkpulse.vercel.app'
const fromEmail = process.env.RESEND_FROM_EMAIL || 'alerts@linkpulse.app'

export async function sendEmailDown(email: string, url: string, time: string) {
  const resend = getResend()
  if (!resend) {
    console.warn('Resend not configured — skipping email alert')
    return
  }

  await resend.emails.send({
    from: fromEmail,
    to: email,
    subject: `🔴 ALERT: ${url} is DOWN`,
    html: `
      <div style="font-family:sans-serif;max-width:500px;margin:0 auto;padding:20px">
        <div style="background:#EF4444;color:white;padding:20px;border-radius:12px;text-align:center;margin-bottom:20px">
          <h1 style="margin:0;font-size:24px">🔴 Site Down Alert</h1>
        </div>
        <p style="font-size:16px"><strong>${url}</strong> is not responding.</p>
        <p style="color:#6B7280">Detected at: ${time}</p>
        <p style="color:#6B7280">We'll send you another email when the site is back online.</p>
        <a href="${siteUrl}/dashboard"
           style="background:#2563EB;color:white;padding:12px 24px;border-radius:8px;text-decoration:none;display:inline-block;margin-top:16px">
          View Dashboard
        </a>
        <p style="color:#9CA3AF;font-size:12px;margin-top:24px">Powered by LinkPulse</p>
      </div>
    `,
  })
}

export async function sendEmailUp(email: string, url: string, duration: number) {
  const resend = getResend()
  if (!resend) {
    console.warn('Resend not configured — skipping email alert')
    return
  }

  await resend.emails.send({
    from: fromEmail,
    to: email,
    subject: `✅ RESOLVED: ${url} is back online`,
    html: `
      <div style="font-family:sans-serif;max-width:500px;margin:0 auto;padding:20px">
        <div style="background:#10B981;color:white;padding:20px;border-radius:12px;text-align:center;margin-bottom:20px">
          <h1 style="margin:0;font-size:24px">✅ Site Back Online</h1>
        </div>
        <p style="font-size:16px"><strong>${url}</strong> is responding again.</p>
        <p style="color:#6B7280">Total downtime: <strong>${duration} minutes</strong></p>
        <a href="${siteUrl}/dashboard"
           style="background:#2563EB;color:white;padding:12px 24px;border-radius:8px;text-decoration:none;display:inline-block;margin-top:16px">
          View Incident Report
        </a>
        <p style="color:#9CA3AF;font-size:12px;margin-top:24px">Powered by LinkPulse</p>
      </div>
    `,
  })
}
