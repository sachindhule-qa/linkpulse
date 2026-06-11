'use client'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

const timeline = [
  { time: '0 min', title: 'Customer tries to visit your site', desc: 'They see an error. Browser spins. Nothing loads.', emoji: '😟', bg: '#FFF5F5', border: '#FECACA', badge: '#EF4444', badgeBg: '#FEE2E2' },
  { time: '2 hrs later', title: 'Sales are dropping silently', desc: 'Checkout is broken. Nobody can buy. You have no idea.', emoji: '📉', bg: '#FFFBEB', border: '#FDE68A', badge: '#D97706', badgeBg: '#FEF3C7' },
  { time: '3 hrs later', title: 'Angry customer WhatsApps you', desc: '"Hey, is your website down? I\'ve been trying all day."', emoji: '😤', bg: '#FFFBEB', border: '#FDE68A', badge: '#D97706', badgeBg: '#FEF3C7' },
  { time: 'Too late', title: 'You calculate the damage', desc: 'Revenue lost. Reputation damaged. All because no one knew.', emoji: '💸', bg: '#FFF5F5', border: '#FECACA', badge: '#DC2626', badgeBg: '#FEE2E2' },
]

export default function PainSection() {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section ref={ref} style={{ background: '#F8FAFF', padding: '88px 24px', borderTop: '1px solid #F1F5F9' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '52px' }}>
          <div style={{ display: 'inline-block', background: '#FEE2E2', border: '1px solid #FECACA', borderRadius: '20px', padding: '5px 14px', fontSize: '12px', fontWeight: '600', color: '#DC2626', marginBottom: '16px' }}>
            THE PROBLEM
          </div>
          <h2 style={{ fontSize: 'clamp(26px,4vw,40px)', fontWeight: '800', color: '#0F172A', letterSpacing: '-0.5px', margin: '0 0 12px' }}>
            Here&apos;s what happens when <span style={{ color: '#DC2626' }}>no one&apos;s watching</span>
          </h2>
          <p style={{ fontSize: '16px', color: '#64748B', maxWidth: '480px', margin: '0 auto', lineHeight: '1.6' }}>
            Every minute of downtime costs money. Most businesses only find out hours later — from an angry customer.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px', marginBottom: '48px' }}>
          {timeline.map((item, i) => (
            <div key={i}
              style={{
                background: item.bg, border: `1.5px solid ${item.border}`, borderRadius: '18px', padding: '24px',
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(28px)',
                transition: `all 0.6s cubic-bezier(0.16,1,0.3,1) ${i * 0.1}s`,
              }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <div style={{ fontSize: '28px' }}>{item.emoji}</div>
                <div style={{ padding: '3px 10px', borderRadius: '20px', background: item.badgeBg, border: `1px solid ${item.border}`, fontSize: '11px', fontWeight: '700', color: item.badge }}>
                  {item.time}
                </div>
              </div>
              <h3 style={{ fontSize: '14px', fontWeight: '700', color: '#1E293B', margin: '0 0 8px', lineHeight: '1.3' }}>{item.title}</h3>
              <p style={{ fontSize: '13px', color: '#64748B', margin: 0, lineHeight: '1.5' }}>{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Solution callout */}
        <div
          style={{
            background: 'linear-gradient(135deg, #F0FDF4, #DCFCE7)', border: '1.5px solid #BBF7D0', borderRadius: '20px', padding: '36px', textAlign: 'center',
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.6s cubic-bezier(0.16,1,0.3,1) 0.5s',
          }}>
          <div style={{ fontSize: '40px', marginBottom: '16px' }}>⚡</div>
          <h3 style={{ fontSize: 'clamp(20px,3vw,28px)', fontWeight: '800', color: '#0F172A', margin: '0 0 12px', letterSpacing: '-0.3px' }}>
            With LinkPulse, you know in <span className="gradient-text-green">60 seconds</span>
          </h3>
          <p style={{ fontSize: '15px', color: '#374151', marginBottom: '28px', lineHeight: '1.6' }}>
            We check your site every minute from multiple locations. The second something goes wrong,
            you get a WhatsApp + email alert — before any customer notices.
          </p>
          <Link href="/auth/login" style={{ textDecoration: 'none' }}>
            <button className="btn-gradient" style={{ padding: '14px 32px', borderRadius: '12px', fontSize: '15px', fontWeight: '600' }}>
              Start monitoring free — 60 seconds setup →
            </button>
          </Link>
        </div>
      </div>
    </section>
  )
}
