'use client'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

const plans = [
  { name: 'Free', price: '$0', period: 'forever', desc: 'Perfect for personal projects', color: '#6366F1', bg: '#FFFFFF', border: '#E8EEF8', features: ['1 website monitor','Email alerts only','5 min check interval','7 day history','Basic dashboard'], cta: 'Start free', href: '/auth/login', featured: false },
  { name: 'Pro', price: '$9', period: '/month', desc: 'For serious website owners', color: '#6366F1', bg: 'linear-gradient(135deg,#EEF2FF,#F0F9FF)', border: '#A5B4FC', features: ['10 websites','WhatsApp + Email alerts','1 min checks','30 day history','Public status page','Response time graphs','Priority support'], cta: 'Start Pro trial', href: '/auth/login', featured: true },
  { name: 'Agency', price: '$29', period: '/month', desc: 'For agencies & developers', color: '#7C3AED', bg: '#FFFFFF', border: '#E8EEF8', features: ['50 websites','All alert channels','30 sec checks','90 day history','White-label status page','Client reports','API access'], cta: 'Start Agency trial', href: '/auth/login', featured: false },
]

export default function Pricing() {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section ref={ref} style={{ background: '#FFFFFF', padding: '88px 24px', borderTop: '1px solid #F1F5F9' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <div style={{ display: 'inline-block', background: '#EEF2FF', border: '1px solid #C7D2FE', borderRadius: '20px', padding: '5px 14px', fontSize: '12px', fontWeight: '600', color: '#6366F1', marginBottom: '16px' }}>PRICING</div>
          <h2 style={{ fontSize: 'clamp(28px,4vw,42px)', fontWeight: '800', color: '#0F172A', letterSpacing: '-0.5px', marginBottom: '12px' }}>
            Simple, <span className="gradient-text">transparent pricing</span>
          </h2>
          <p style={{ fontSize: '17px', color: '#64748B' }}>Start free. Upgrade when you need WhatsApp alerts.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px', alignItems: 'start' }}>
          {plans.map((plan, i) => (
            <div key={plan.name}
              style={{
                borderRadius: '20px', padding: '32px',
                background: plan.featured ? plan.bg : plan.bg,
                border: plan.featured ? '2px solid #A5B4FC' : `1px solid ${plan.border}`,
                boxShadow: plan.featured ? '0 8px 40px rgba(99,102,241,0.15)' : '0 2px 16px rgba(0,0,0,0.04)',
                transform: plan.featured ? 'scale(1.03)' : 'scale(1)',
                opacity: visible ? 1 : 0,
                transition: `all 0.6s cubic-bezier(0.16,1,0.3,1) ${i * 0.1}s`,
                position: 'relative'
              }}>
              {plan.featured && (
                <div style={{ position: 'absolute', top: '-13px', left: '50%', transform: 'translateX(-50%)', background: 'linear-gradient(135deg,#3B82F6,#6366F1)', color: 'white', fontSize: '11px', fontWeight: '700', padding: '4px 16px', borderRadius: '20px', whiteSpace: 'nowrap', boxShadow: '0 4px 12px rgba(99,102,241,0.3)' }}>
                  MOST POPULAR ⭐
                </div>
              )}
              <div style={{ marginBottom: '24px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#1E293B', marginBottom: '4px' }}>{plan.name}</h3>
                <p style={{ fontSize: '13px', color: '#94A3B8', marginBottom: '16px' }}>{plan.desc}</p>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
                  <span style={{ fontSize: '42px', fontWeight: '800', color: plan.color, letterSpacing: '-1px' }}>{plan.price}</span>
                  <span style={{ fontSize: '14px', color: '#94A3B8', fontWeight: '500' }}>{plan.period}</span>
                </div>
              </div>

              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 28px' }}>
                {plan.features.map(f => (
                  <li key={f} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', color: '#374151', padding: '8px 0', borderBottom: '1px solid #F8FAFF', fontWeight: '500' }}>
                    <span style={{ width: '18px', height: '18px', borderRadius: '50%', background: '#DCFCE7', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', flexShrink: 0, color: '#16A34A', fontWeight: '700' }}>✓</span>
                    {f}
                  </li>
                ))}
              </ul>

              <Link href={plan.href} style={{ textDecoration: 'none' }}>
                <button
                  className={plan.featured ? 'btn-gradient' : ''}
                  style={{
                    width: '100%', padding: '13px', borderRadius: '11px', fontSize: '14px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s',
                    ...(plan.featured ? {} : { background: '#F8FAFF', border: '1.5px solid #E2E8F0', color: '#475569' })
                  }}>
                  {plan.cta} →
                </button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
