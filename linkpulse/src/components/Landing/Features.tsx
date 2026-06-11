'use client'
import { useEffect, useRef, useState } from 'react'

const features = [
  { icon: '⚡', title: '60-Second Alerts', desc: 'Our monitors check your site every minute. The moment it goes down, you get notified instantly — before your customers notice.', bg: '#FFFBEB', border: '#FDE68A', iconBg: '#FEF3C7' },
  { icon: '💬', title: 'WhatsApp Alerts', desc: "Email gets ignored. WhatsApp doesn't. Get alerts on the app you already check 50 times a day.", bg: '#F0FDF4', border: '#BBF7D0', iconBg: '#DCFCE7' },
  { icon: '📊', title: 'Uptime History', desc: '30-day uptime calendar, response time graphs, incident reports. Know exactly when your site was slow or down.', bg: '#EEF2FF', border: '#C7D2FE', iconBg: '#E0E7FF' },
  { icon: '🌍', title: 'Public Status Page', desc: 'Share a beautiful public status page with your clients. Build trust with real-time transparency.', bg: '#F0F9FF', border: '#BAE6FD', iconBg: '#E0F2FE' },
  { icon: '🔔', title: 'Multi-Channel Alerts', desc: 'WhatsApp, Email, SMS — get notified on all your channels. Never miss a critical downtime event.', bg: '#FDF4FF', border: '#E9D5FF', iconBg: '#F3E8FF' },
  { icon: '🚀', title: 'Setup in 60 Seconds', desc: 'Paste your URL, enter your WhatsApp number, done. No complex configuration needed.', bg: '#F0FDF4', border: '#BBF7D0', iconBg: '#DCFCE7' },
]

export default function Features() {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section ref={ref} style={{ background: '#FFFFFF', padding: '88px 24px', borderTop: '1px solid #F1F5F9' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <div style={{ display: 'inline-block', background: '#EEF2FF', border: '1px solid #C7D2FE', borderRadius: '20px', padding: '5px 14px', fontSize: '12px', fontWeight: '600', color: '#6366F1', marginBottom: '16px' }}>FEATURES</div>
          <h2 style={{ fontSize: 'clamp(28px,4vw,42px)', fontWeight: '800', color: '#0F172A', letterSpacing: '-0.5px', marginBottom: '12px' }}>
            Everything you need to <span className="gradient-text">stay online</span>
          </h2>
          <p style={{ fontSize: '17px', color: '#64748B', maxWidth: '480px', margin: '0 auto', lineHeight: '1.6' }}>
            Simple, powerful tools that keep your business running 24/7
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
          {features.map((f, i) => (
            <div key={f.title}
              style={{
                background: f.bg, border: `1px solid ${f.border}`, borderRadius: '18px', padding: '28px',
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(28px)',
                transition: `all 0.6s cubic-bezier(0.16,1,0.3,1) ${i * 0.08}s`,
                cursor: 'default'
              }}
              onMouseOver={e => { (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 32px rgba(99,102,241,0.1)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)' }}
              onMouseOut={e => { (e.currentTarget as HTMLElement).style.boxShadow = 'none'; (e.currentTarget as HTMLElement).style.transform = visible ? 'translateY(0)' : 'translateY(28px)' }}
            >
              <div style={{ width: '50px', height: '50px', borderRadius: '14px', background: f.iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', marginBottom: '18px', border: `1px solid ${f.border}` }}>
                {f.icon}
              </div>
              <h3 style={{ fontSize: '16px', fontWeight: '700', color: '#1E293B', marginBottom: '8px' }}>{f.title}</h3>
              <p style={{ fontSize: '14px', color: '#64748B', lineHeight: '1.6', margin: 0 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
