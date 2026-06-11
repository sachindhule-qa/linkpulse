'use client'
import { useEffect, useRef, useState } from 'react'

const steps = [
  { num: '01', icon: '🔗', title: 'Add your website URL', desc: 'Paste your website URL and give it a name. Takes just 10 seconds to set up.', color: '#EEF2FF', border: '#C7D2FE' },
  { num: '02', icon: '💬', title: 'Connect WhatsApp', desc: 'Enter your WhatsApp number. We send a test message to confirm everything works.', color: '#F0FDF4', border: '#BBF7D0' },
  { num: '03', icon: '☕', title: 'Relax — we watch 24/7', desc: "We check every minute. You'll know the second it goes down — before customers do.", color: '#FFFBEB', border: '#FDE68A' },
]

export default function HowItWorks() {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section ref={ref} style={{ background: '#F8FAFF', padding: '88px 24px', borderTop: '1px solid #F1F5F9' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <div style={{ display: 'inline-block', background: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: '20px', padding: '5px 14px', fontSize: '12px', fontWeight: '600', color: '#16A34A', marginBottom: '16px' }}>HOW IT WORKS</div>
          <h2 style={{ fontSize: 'clamp(28px,4vw,42px)', fontWeight: '800', color: '#0F172A', letterSpacing: '-0.5px', marginBottom: '12px' }}>
            Up and running in <span className="gradient-text">3 steps</span>
          </h2>
          <p style={{ fontSize: '17px', color: '#64748B' }}>No technical knowledge required</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px', position: 'relative' }}>
          {steps.map((step, i) => (
            <div key={step.num}
              style={{
                background: '#FFFFFF', border: `1px solid ${step.border}`, borderRadius: '20px', padding: '32px', textAlign: 'center',
                boxShadow: '0 2px 16px rgba(0,0,0,0.04)',
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(32px)',
                transition: `all 0.7s cubic-bezier(0.16,1,0.3,1) ${i * 0.15}s`,
                position: 'relative'
              }}>
              <div style={{ position: 'absolute', top: '16px', right: '16px', fontSize: '11px', fontWeight: '700', color: '#6366F1', background: step.color, padding: '3px 9px', borderRadius: '6px', border: `1px solid ${step.border}` }}>{step.num}</div>
              <div style={{ width: '64px', height: '64px', borderRadius: '18px', background: step.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '30px', margin: '0 auto 20px', border: `1px solid ${step.border}` }}>{step.icon}</div>
              <h3 style={{ fontSize: '17px', fontWeight: '700', color: '#1E293B', marginBottom: '10px' }}>{step.title}</h3>
              <p style={{ fontSize: '14px', color: '#64748B', lineHeight: '1.6', margin: 0 }}>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
