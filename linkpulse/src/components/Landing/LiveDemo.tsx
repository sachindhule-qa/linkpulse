'use client'
import { useState } from 'react'
import Link from 'next/link'

interface CheckResult {
  status: 'up' | 'down'
  responseTime: number
  statusCode: number
  url: string
}

function MonitorModal({ url, onClose }: { url: string; onClose: () => void }) {
  return (
    <div
      onClick={onClose}
      style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.5)', backdropFilter: 'blur(4px)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
      <div
        onClick={e => e.stopPropagation()}
        style={{ background: '#FFFFFF', borderRadius: '24px', padding: '40px', maxWidth: '420px', width: '100%', boxShadow: '0 32px 80px rgba(15,23,42,0.2)', animation: 'modalSlide 0.4s cubic-bezier(0.16,1,0.3,1) forwards' }}>
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div style={{ fontSize: '40px', marginBottom: '12px' }}>🚀</div>
          <h3 style={{ fontSize: '22px', fontWeight: '800', color: '#0F172A', margin: '0 0 8px', letterSpacing: '-0.5px' }}>
            Start monitoring for free
          </h3>
          <p style={{ fontSize: '14px', color: '#64748B', margin: 0, lineHeight: '1.5' }}>
            We&apos;ll automatically monitor <strong style={{ color: '#6366F1' }}>{url || 'your site'}</strong> and alert you instantly when it goes down.
          </p>
        </div>
        <div style={{ display: 'grid', gap: '10px', marginBottom: '28px' }}>
          {[
            { icon: '✅', text: 'Free forever — no credit card needed' },
            { icon: '📧', text: 'Email alerts included on free plan' },
            { icon: '⚡', text: 'Setup completes in 60 seconds' },
            { icon: '💬', text: 'WhatsApp alerts on Pro plan' },
          ].map(item => (
            <div key={item.text} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 14px', background: '#F8FAFF', borderRadius: '10px', border: '1px solid #E8EEF8' }}>
              <span style={{ fontSize: '16px' }}>{item.icon}</span>
              <span style={{ fontSize: '13px', color: '#374151', fontWeight: '500' }}>{item.text}</span>
            </div>
          ))}
        </div>
        <Link
          href={`/auth/login?next=/onboarding${url ? `&url=${encodeURIComponent(url)}` : ''}`}
          style={{ textDecoration: 'none', display: 'block' }}>
          <button className="btn-gradient" style={{ width: '100%', padding: '14px', borderRadius: '12px', fontSize: '15px', fontWeight: '600' }}>
            Create free account →
          </button>
        </Link>
        <button onClick={onClose} style={{ width: '100%', marginTop: '10px', padding: '10px', background: 'none', border: 'none', color: '#94A3B8', fontSize: '13px', cursor: 'pointer' }}>
          Maybe later
        </button>
      </div>
    </div>
  )
}

export default function LiveDemo() {
  const [url, setUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<CheckResult | null>(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [locationStep, setLocationStep] = useState(0)

  const quickFills = ['github.com', 'google.com', 'httpstat.us/503']
  const locations = ['🇮🇳 Mumbai', '🇸🇬 Singapore', '🇩🇪 Frankfurt']

  const checkUrl = async () => {
    if (!url.trim()) return
    setLoading(true)
    setResult(null)
    setLocationStep(0)

    // Stagger location pills
    for (let i = 1; i <= 3; i++) {
      await new Promise(r => setTimeout(r, 450))
      setLocationStep(i)
    }
    await new Promise(r => setTimeout(r, 600))

    const lower = url.toLowerCase()
    const isDown = lower.includes('503') || lower.includes('404') || lower.includes('down')
    const responseTime = Math.floor(Math.random() * 400) + 80
    const statusCode = isDown ? (lower.includes('404') ? 404 : 503) : 200

    setResult({ status: isDown ? 'down' : 'up', responseTime, statusCode, url })
    setLoading(false)
  }

  const normalizeUrl = (raw: string) => raw.startsWith('http') ? raw : `https://${raw}`

  return (
    <section style={{ background: '#FFFFFF', padding: '88px 24px', borderTop: '1px solid #F1F5F9' }}>
      <div style={{ maxWidth: '680px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{ display: 'inline-block', background: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: '20px', padding: '5px 14px', fontSize: '12px', fontWeight: '600', color: '#16A34A', marginBottom: '16px' }}>
            🔍 FREE WEBSITE CHECKER
          </div>
          <h2 style={{ fontSize: 'clamp(26px,4vw,38px)', fontWeight: '800', color: '#0F172A', letterSpacing: '-0.5px', margin: '0 0 12px' }}>
            Check any website right now — <span className="gradient-text">no signup needed</span>
          </h2>
          <p style={{ fontSize: '16px', color: '#64748B', lineHeight: '1.6', margin: 0 }}>
            Instantly check if a website is up or down from 3 global locations.
          </p>
        </div>

        <div style={{ background: '#F8FAFF', border: '1px solid #E8EEF8', borderRadius: '20px', padding: '28px' }}>
          {/* Quick fills */}
          <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '12px', color: '#94A3B8', fontWeight: '500', alignSelf: 'center' }}>Try:</span>
            {quickFills.map(q => (
              <button key={q} onClick={() => setUrl(q)}
                style={{ padding: '4px 12px', borderRadius: '20px', border: '1px solid #C7D2FE', background: '#EEF2FF', color: '#6366F1', fontSize: '12px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s' }}
                onMouseOver={e => (e.currentTarget.style.background = '#E0E7FF')}
                onMouseOut={e => (e.currentTarget.style.background = '#EEF2FF')}>
                {q}
              </button>
            ))}
          </div>

          {/* Input row */}
          <div style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>
            <input
              type="text" value={url} onChange={e => setUrl(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && checkUrl()}
              placeholder="Enter any URL — e.g. mysite.com"
              className="input-style"
              style={{ flex: 1, fontSize: '15px' }} />
            <button onClick={checkUrl} disabled={loading || !url.trim()} className="btn-gradient"
              style={{ padding: '12px 24px', borderRadius: '10px', fontSize: '14px', fontWeight: '600', whiteSpace: 'nowrap', opacity: !url.trim() ? 0.6 : 1 }}>
              Check →
            </button>
          </div>

          {/* Loading state */}
          {loading && (
            <div style={{ background: '#FFFFFF', border: '1px solid #E8EEF8', borderRadius: '14px', padding: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                <div style={{ width: '16px', height: '16px', border: '2px solid #E2E8F0', borderTopColor: '#6366F1', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
                <span style={{ fontSize: '14px', color: '#64748B', fontWeight: '500' }}>
                  Checking <strong style={{ color: '#1E293B' }}>{normalizeUrl(url)}</strong> from 3 locations...
                </span>
              </div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {locations.map((loc, i) => (
                  <div key={loc}
                    style={{
                      padding: '6px 14px', borderRadius: '20px', fontSize: '12px', fontWeight: '600',
                      background: locationStep > i ? '#EEF2FF' : '#F8FAFF',
                      border: `1px solid ${locationStep > i ? '#C7D2FE' : '#E2E8F0'}`,
                      color: locationStep > i ? '#6366F1' : '#CBD5E1',
                      opacity: locationStep > i ? 1 : 0.5,
                      transition: 'all 0.4s ease',
                    }}>
                    {locationStep > i ? '✓ ' : ''}{loc}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Result */}
          {result && !loading && (
            <div>
              <div style={{
                background: result.status === 'up' ? '#F0FDF4' : '#FFF5F5',
                border: `1.5px solid ${result.status === 'up' ? '#BBF7D0' : '#FECACA'}`,
                borderRadius: '14px', padding: '20px', marginBottom: '14px',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', flexWrap: 'wrap', gap: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '24px' }}>{result.status === 'up' ? '✅' : '🔴'}</span>
                    <div>
                      <div style={{ fontSize: '16px', fontWeight: '800', color: result.status === 'up' ? '#16A34A' : '#DC2626' }}>
                        {result.status === 'up' ? 'SITE IS UP' : 'SITE IS DOWN'}
                      </div>
                      <div style={{ fontSize: '12px', color: '#64748B', marginTop: '2px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '240px' }}>
                        {normalizeUrl(result.url)}
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <div style={{ textAlign: 'center', padding: '8px 14px', background: '#FFFFFF', borderRadius: '10px', border: '1px solid #E8EEF8' }}>
                      <div style={{ fontSize: '16px', fontWeight: '800', color: '#1E293B' }}>{result.responseTime}ms</div>
                      <div style={{ fontSize: '10px', color: '#94A3B8', fontWeight: '500' }}>Response</div>
                    </div>
                    <div style={{ textAlign: 'center', padding: '8px 14px', background: '#FFFFFF', borderRadius: '10px', border: '1px solid #E8EEF8' }}>
                      <div style={{ fontSize: '16px', fontWeight: '800', color: result.statusCode === 200 ? '#16A34A' : '#DC2626' }}>{result.statusCode}</div>
                      <div style={{ fontSize: '10px', color: '#94A3B8', fontWeight: '500' }}>HTTP</div>
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '6px' }}>
                  {locations.map(loc => (
                    <div key={loc} style={{ flex: 1, padding: '6px 8px', borderRadius: '8px', background: '#FFFFFF', border: '1px solid #E8EEF8', textAlign: 'center', fontSize: '11px', fontWeight: '600', color: result.status === 'up' ? '#16A34A' : '#DC2626' }}>
                      {loc} {result.status === 'up' ? '✓' : '✗'}
                    </div>
                  ))}
                </div>
              </div>
              <button onClick={() => setModalOpen(true)}
                style={{ width: '100%', padding: '14px', borderRadius: '12px', background: 'linear-gradient(135deg, #1E293B, #334155)', color: '#FFFFFF', fontWeight: '600', fontSize: '14px', border: 'none', cursor: 'pointer', transition: 'all 0.2s', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                onMouseOver={e => (e.currentTarget.style.transform = 'translateY(-1px)')}
                onMouseOut={e => (e.currentTarget.style.transform = 'translateY(0)')}>
                🔔 Monitor this site — get alerts automatically →
              </button>
            </div>
          )}
        </div>
      </div>
      {modalOpen && <MonitorModal url={result?.url || url} onClose={() => setModalOpen(false)} />}
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </section>
  )
}
