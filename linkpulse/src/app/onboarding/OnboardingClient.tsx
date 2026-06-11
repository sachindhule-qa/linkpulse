'use client'
import { useEffect, useState, useCallback } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import toast from 'react-hot-toast'

type Step = 1 | 2 | 3 | 4

function ProgressBar({ step }: { step: Step }) {
  const steps = ['Welcome', 'Add Website', 'Set Alerts', 'Done']
  const pct = ((step - 1) / 3) * 100
  return (
    <div style={{ marginBottom: '32px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
        {steps.map((s, i) => (
          <div key={s} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
            <div style={{
              width: '28px', height: '28px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: '700',
              background: i + 1 <= step ? 'linear-gradient(135deg,#3B82F6,#6366F1)' : '#F1F5F9',
              color: i + 1 <= step ? '#FFFFFF' : '#94A3B8',
              boxShadow: i + 1 === step ? '0 4px 12px rgba(99,102,241,0.3)' : 'none',
              transition: 'all 0.3s ease',
            }}>
              {i + 1 < step ? '✓' : i + 1}
            </div>
            <span style={{ fontSize: '10px', fontWeight: '600', color: i + 1 <= step ? '#6366F1' : '#CBD5E1', whiteSpace: 'nowrap' }}>{s}</span>
          </div>
        ))}
      </div>
      <div style={{ background: '#EEF2FF', borderRadius: '4px', height: '4px', overflow: 'hidden' }}>
        <div style={{ height: '4px', background: 'linear-gradient(90deg, #3B82F6, #6366F1)', borderRadius: '4px', width: `${pct}%`, transition: 'width 0.5s cubic-bezier(0.16,1,0.3,1)' }} />
      </div>
    </div>
  )
}

function isValidUrl(raw: string): boolean {
  try {
    const url = raw.startsWith('http') ? raw : `https://${raw}`
    new URL(url)
    return true
  } catch { return false }
}

function getHostname(raw: string): string {
  try {
    const url = raw.startsWith('http') ? raw : `https://${raw}`
    return new URL(url).hostname
  } catch { return raw }
}

export default function OnboardingClient() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [step, setStep] = useState<Step>(1)
  const [email, setEmail] = useState('')
  const [url, setUrl] = useState('')
  const [displayName, setDisplayName] = useState('')
  const [whatsapp, setWhatsapp] = useState('')
  const [loading, setLoading] = useState(false)
  const [urlValid, setUrlValid] = useState<boolean | null>(null)

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(({ data }) => {
      if (data.user?.email) setEmail(data.user.email)
    })
    const initialUrl = searchParams.get('url') || ''
    if (initialUrl) {
      setUrl(initialUrl)
      const valid = isValidUrl(initialUrl)
      setUrlValid(valid)
      if (valid) setDisplayName(getHostname(initialUrl))
    }
  }, [searchParams])

  const handleUrlChange = useCallback((val: string) => {
    setUrl(val)
    if (!val) { setUrlValid(null); return }
    const valid = isValidUrl(val)
    setUrlValid(valid)
    if (valid) setDisplayName(getHostname(val))
  }, [])

  const handleAddMonitor = async () => {
    if (!urlValid || !url) return
    setLoading(true)
    try {
      const normalizedUrl = url.startsWith('http') ? url : `https://${url}`
      const res = await fetch('/api/monitors', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: normalizedUrl, name: displayName || getHostname(url) }),
      })
      if (!res.ok) {
        const d = await res.json()
        throw new Error(d.error || 'Failed to create monitor')
      }
      toast.success('Monitor created!')
      setStep(3)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to create monitor')
    } finally { setLoading(false) }
  }

  const handleSaveAlerts = async () => {
    setLoading(true)
    try {
      if (whatsapp) {
        await fetch('/api/profile', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ whatsapp_number: whatsapp }),
        })
      }
      setStep(4)
    } catch { toast.error('Failed to save') }
    finally { setLoading(false) }
  }

  const card = (children: React.ReactNode) => (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #EEF2FF 0%, #F8FAFF 60%, #F0FDF4 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 24px' }}>
      <div style={{ background: '#FFFFFF', border: '1px solid #E8EEF8', borderRadius: '24px', padding: '40px', width: '100%', maxWidth: '520px', boxShadow: '0 24px 64px rgba(99,102,241,0.1)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '32px' }}>
          <div style={{ width: '34px', height: '34px', borderRadius: '10px', background: 'linear-gradient(135deg,#3B82F6,#6366F1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', fontWeight: '800', color: 'white' }}>LP</div>
          <span style={{ fontSize: '17px', fontWeight: '700', color: '#1E293B' }}>LinkPulse</span>
        </div>
        <ProgressBar step={step} />
        {children}
      </div>
    </div>
  )

  if (step === 1) return card(
    <div className="fade-up">
      <div style={{ fontSize: '40px', marginBottom: '16px' }}>👋</div>
      <h1 style={{ fontSize: '26px', fontWeight: '800', color: '#0F172A', margin: '0 0 8px', letterSpacing: '-0.5px' }}>
        Welcome{email ? `, ${email.split('@')[0]}` : ''}!
      </h1>
      <p style={{ fontSize: '15px', color: '#64748B', margin: '0 0 32px', lineHeight: '1.6' }}>
        Let&apos;s get your website monitored in the next 60 seconds.
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '32px' }}>
        {[
          { icon: '⚡', text: '60-second alerts when your site goes down' },
          { icon: '📧', text: 'Free email alerts included immediately' },
          { icon: '📊', text: 'Uptime dashboard and incident history' },
          { icon: '💬', text: 'WhatsApp alerts available with Pro plan' },
        ].map(item => (
          <div key={item.text} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', background: '#F8FAFF', borderRadius: '12px', border: '1px solid #E8EEF8' }}>
            <span style={{ fontSize: '18px' }}>{item.icon}</span>
            <span style={{ fontSize: '14px', color: '#374151', fontWeight: '500' }}>{item.text}</span>
          </div>
        ))}
      </div>
      <button onClick={() => setStep(2)} className="btn-gradient" style={{ width: '100%', padding: '14px', borderRadius: '12px', fontSize: '15px', fontWeight: '600' }}>
        Let&apos;s get started →
      </button>
    </div>
  )

  if (step === 2) {
    const quickFills = ['github.com', 'vercel.com', 'httpstat.us/503']
    return card(
      <div className="fade-up">
        <h2 style={{ fontSize: '22px', fontWeight: '800', color: '#0F172A', margin: '0 0 6px', letterSpacing: '-0.3px' }}>Add your website</h2>
        <p style={{ fontSize: '14px', color: '#64748B', margin: '0 0 28px' }}>We&apos;ll start monitoring it immediately after you add it.</p>
        <div style={{ display: 'flex', gap: '6px', marginBottom: '16px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '12px', color: '#94A3B8', fontWeight: '500', alignSelf: 'center' }}>Try:</span>
          {quickFills.map(q => (
            <button key={q} onClick={() => handleUrlChange(q)}
              style={{ padding: '4px 12px', borderRadius: '20px', border: '1px solid #C7D2FE', background: '#EEF2FF', color: '#6366F1', fontSize: '12px', fontWeight: '600', cursor: 'pointer' }}>
              {q}
            </button>
          ))}
        </div>
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#374151', marginBottom: '6px' }}>Website URL</label>
          <div style={{ position: 'relative' }}>
            <input type="text" value={url} onChange={e => handleUrlChange(e.target.value)}
              placeholder="e.g. mysite.com or https://mysite.com"
              className="input-style"
              style={{ paddingRight: '40px', borderColor: urlValid === false ? '#EF4444' : urlValid === true ? '#10B981' : undefined }} />
            {urlValid !== null && (
              <span style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', fontSize: '16px' }}>
                {urlValid ? '✅' : '❌'}
              </span>
            )}
          </div>
          {urlValid === false && <p style={{ fontSize: '12px', color: '#EF4444', margin: '4px 0 0' }}>Please enter a valid URL</p>}
        </div>
        <div style={{ marginBottom: '28px' }}>
          <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#374151', marginBottom: '6px' }}>Display Name</label>
          <input type="text" value={displayName} onChange={e => setDisplayName(e.target.value)}
            placeholder="My Website" className="input-style" />
          <p style={{ fontSize: '12px', color: '#94A3B8', margin: '4px 0 0' }}>Auto-filled from URL — change if you like</p>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={() => setStep(1)} style={{ flex: 1, padding: '13px', borderRadius: '11px', background: '#F8FAFF', border: '1.5px solid #E2E8F0', color: '#64748B', fontSize: '14px', cursor: 'pointer', fontWeight: '500' }}>
            ← Back
          </button>
          <button onClick={handleAddMonitor} disabled={!urlValid || loading} className="btn-gradient"
            style={{ flex: 2, padding: '13px', borderRadius: '11px', fontSize: '14px', fontWeight: '600', opacity: !urlValid ? 0.6 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            {loading ? (
              <><span style={{ width: '14px', height: '14px', border: '2px solid rgba(255,255,255,0.4)', borderTopColor: 'white', borderRadius: '50%', display: 'inline-block', animation: 'spin 1s linear infinite' }} /> Adding...</>
            ) : 'Add Monitor →'}
          </button>
        </div>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    )
  }

  if (step === 3) return card(
    <div className="fade-up">
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#DCFCE7', border: '1px solid #BBF7D0', borderRadius: '20px', padding: '6px 14px', fontSize: '13px', fontWeight: '600', color: '#16A34A', marginBottom: '24px' }}>
        ✓ Monitor created successfully!
      </div>
      <h2 style={{ fontSize: '22px', fontWeight: '800', color: '#0F172A', margin: '0 0 6px', letterSpacing: '-0.3px' }}>Set up your alerts</h2>
      <p style={{ fontSize: '14px', color: '#64748B', margin: '0 0 24px' }}>Configure how you want to be notified when your site goes down.</p>
      <div style={{ background: '#F0FDF4', border: '1.5px solid #BBF7D0', borderRadius: '14px', padding: '18px', marginBottom: '12px', display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
        <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: '#DCFCE7', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', flexShrink: 0 }}>📧</div>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <span style={{ fontSize: '14px', fontWeight: '700', color: '#1E293B' }}>Email Alerts</span>
            <span style={{ padding: '2px 8px', borderRadius: '20px', background: '#DCFCE7', border: '1px solid #BBF7D0', fontSize: '11px', fontWeight: '700', color: '#16A34A' }}>✓ Active</span>
          </div>
          <p style={{ fontSize: '13px', color: '#374151', margin: 0 }}>Sending to <strong style={{ color: '#16A34A' }}>{email}</strong></p>
        </div>
      </div>
      <div style={{ background: '#F8FAFF', border: '1px solid #E8EEF8', borderRadius: '14px', padding: '18px', marginBottom: '28px', display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
        <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: '#DCFCE7', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', flexShrink: 0 }}>💬</div>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <span style={{ fontSize: '14px', fontWeight: '700', color: '#1E293B' }}>WhatsApp Alerts</span>
            <span style={{ padding: '2px 8px', borderRadius: '20px', background: '#EEF2FF', border: '1px solid #C7D2FE', fontSize: '11px', fontWeight: '700', color: '#6366F1' }}>PRO</span>
          </div>
          <input type="tel" value={whatsapp} onChange={e => setWhatsapp(e.target.value)}
            placeholder="+91 98765 43210" className="input-style"
            style={{ marginBottom: '6px', fontSize: '13px' }} />
          <p style={{ fontSize: '12px', color: '#94A3B8', margin: 0 }}>Optional — requires Pro plan to receive alerts</p>
        </div>
      </div>
      <div style={{ display: 'flex', gap: '10px' }}>
        <button onClick={() => setStep(4)} style={{ flex: 1, padding: '13px', borderRadius: '11px', background: '#F8FAFF', border: '1.5px solid #E2E8F0', color: '#64748B', fontSize: '14px', cursor: 'pointer', fontWeight: '500' }}>
          Skip
        </button>
        <button onClick={handleSaveAlerts} disabled={loading} className="btn-gradient"
          style={{ flex: 2, padding: '13px', borderRadius: '11px', fontSize: '14px', fontWeight: '600', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
          {loading ? (
            <><span style={{ width: '14px', height: '14px', border: '2px solid rgba(255,255,255,0.4)', borderTopColor: 'white', borderRadius: '50%', display: 'inline-block', animation: 'spin 1s linear infinite' }} /> Saving...</>
          ) : 'Save & Continue →'}
        </button>
      </div>
    </div>
  )

  return card(
    <div className="fade-up" style={{ textAlign: 'center' }}>
      <div style={{ fontSize: '56px', marginBottom: '20px' }}>🎉</div>
      <h2 style={{ fontSize: '26px', fontWeight: '800', color: '#0F172A', margin: '0 0 8px', letterSpacing: '-0.5px' }}>You&apos;re all set!</h2>
      <p style={{ fontSize: '15px', color: '#64748B', margin: '0 0 32px', lineHeight: '1.6' }}>
        LinkPulse is now monitoring your website 24/7. We&apos;ll alert you the moment anything goes wrong.
      </p>
      <div style={{ background: '#F8FAFF', border: '1px solid #E8EEF8', borderRadius: '16px', padding: '20px', marginBottom: '28px', textAlign: 'left' }}>
        <h3 style={{ fontSize: '13px', fontWeight: '700', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.5px', margin: '0 0 14px' }}>Monitoring Summary</h3>
        {[
          { label: 'Monitoring', value: url ? (url.startsWith('http') ? url : `https://${url}`) : 'Your website', color: '#6366F1' },
          { label: 'Alert channel', value: whatsapp ? 'Email + WhatsApp' : 'Email', color: '#16A34A' },
          { label: 'Check interval', value: 'Every 5 minutes', color: '#1E293B' },
          { label: 'Status', value: 'Active ✓', color: '#16A34A' },
        ].map(item => (
          <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid #F1F5F9' }}>
            <span style={{ fontSize: '13px', color: '#64748B', fontWeight: '500' }}>{item.label}</span>
            <span style={{ fontSize: '13px', color: item.color, fontWeight: '700', maxWidth: '55%', textAlign: 'right', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.value}</span>
          </div>
        ))}
      </div>
      <button onClick={() => router.push('/dashboard')} className="btn-gradient"
        style={{ width: '100%', padding: '14px', borderRadius: '12px', fontSize: '15px', fontWeight: '600', marginBottom: '12px' }}>
        Go to Dashboard →
      </button>
      {!whatsapp && (
        <a href="/pricing" style={{ fontSize: '13px', color: '#6366F1', textDecoration: 'none', fontWeight: '500' }}>
          Want WhatsApp alerts? Upgrade to Pro →
        </a>
      )}
    </div>
  )
}
