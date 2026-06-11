'use client'
import { useEffect, useRef, useState } from 'react'

export default function WhatsAppPreview() {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.15 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section ref={ref} style={{ background: '#F8FAFF', padding: '88px 24px', borderTop: '1px solid #F1F5F9' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '64px', alignItems: 'center' }}>

        {/* Left: copy */}
        <div style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateX(0)' : 'translateX(-30px)', transition: 'all 0.7s cubic-bezier(0.16,1,0.3,1)' }}>
          <div style={{ display: 'inline-block', background: '#DCFCE7', border: '1px solid #BBF7D0', borderRadius: '20px', padding: '5px 14px', fontSize: '12px', fontWeight: '600', color: '#16A34A', marginBottom: '24px' }}>
            💬 WHATSAPP ALERTS
          </div>
          <h2 style={{ fontSize: 'clamp(26px,4vw,40px)', fontWeight: '800', color: '#0F172A', letterSpacing: '-0.5px', margin: '0 0 16px', lineHeight: '1.15' }}>
            Get alerts where you <span className="gradient-text">actually look</span>
          </h2>
          <p style={{ fontSize: '16px', color: '#64748B', lineHeight: '1.7', marginBottom: '32px' }}>
            Email inboxes fill up. Slack notifications get buried. WhatsApp is the one app everyone checks — which is exactly why we alert you there.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {[
              { icon: '⚡', title: 'Instant delivery', desc: 'Alerts arrive within 60 seconds of downtime being detected' },
              { icon: '📍', title: 'Full context included', desc: 'Site name, downtime start time, and affected URLs in every alert' },
              { icon: '✅', title: 'Recovery notification', desc: 'Know the moment your site is back online, with total downtime duration' },
              { icon: '🔕', title: 'No spam', desc: 'One alert when it goes down, one when it comes back up — that\'s it' },
            ].map(item => (
              <div key={item.title} style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: '#DCFCE7', border: '1px solid #BBF7D0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', flexShrink: 0 }}>
                  {item.icon}
                </div>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: '700', color: '#1E293B', marginBottom: '2px' }}>{item.title}</div>
                  <div style={{ fontSize: '13px', color: '#64748B', lineHeight: '1.5' }}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: WhatsApp phone mockup */}
        <div style={{ display: 'flex', justifyContent: 'center', opacity: visible ? 1 : 0, transform: visible ? 'translateX(0)' : 'translateX(30px)', transition: 'all 0.7s cubic-bezier(0.16,1,0.3,1) 0.15s' }}>
          <div style={{ width: '300px', borderRadius: '24px', overflow: 'hidden', boxShadow: '0 32px 80px rgba(15,23,42,0.15)', border: '1px solid #E8EEF8' }}>
            {/* WhatsApp header */}
            <div style={{ background: '#075E54', padding: '14px 16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#25D366', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px' }}>🔔</div>
              <div>
                <div style={{ fontSize: '14px', fontWeight: '700', color: '#FFFFFF' }}>LinkPulse Alerts</div>
                <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.7)' }}>Business account · online</div>
              </div>
            </div>

            {/* Chat body */}
            <div style={{ background: '#ECE5DD', padding: '16px 12px', minHeight: '300px', display: 'flex', flexDirection: 'column', gap: '12px', backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(0,0,0,0.03) 1px, transparent 0)', backgroundSize: '20px 20px' }}>

              {/* Down alert bubble */}
              <div className="float-anim" style={{ alignSelf: 'flex-start', maxWidth: '85%', animationDuration: '4s' }}>
                <div style={{ background: '#FFFFFF', borderRadius: '4px 16px 16px 16px', padding: '12px 14px', boxShadow: '0 1px 3px rgba(0,0,0,0.12)' }}>
                  <div style={{ fontSize: '11px', fontWeight: '700', color: '#075E54', marginBottom: '6px' }}>LinkPulse</div>
                  <div style={{ fontSize: '13px', color: '#1E293B', lineHeight: '1.5' }}>
                    🔴 <strong>SITE DOWN ALERT</strong><br />
                    <span style={{ color: '#DC2626', fontWeight: '600' }}>myshop.com</span> is not responding<br />
                    <span style={{ color: '#94A3B8', fontSize: '12px' }}>Detected at 2:34 PM · From 3 locations</span>
                  </div>
                </div>
                <div style={{ fontSize: '10px', color: '#94A3B8', marginTop: '4px', marginLeft: '4px' }}>2:34 PM ✓✓</div>
              </div>

              {/* Recovery bubble */}
              <div className="float-anim" style={{ alignSelf: 'flex-start', maxWidth: '85%', animationDuration: '4s', animationDelay: '0.5s' }}>
                <div style={{ background: '#FFFFFF', borderRadius: '4px 16px 16px 16px', padding: '12px 14px', boxShadow: '0 1px 3px rgba(0,0,0,0.12)' }}>
                  <div style={{ fontSize: '11px', fontWeight: '700', color: '#075E54', marginBottom: '6px' }}>LinkPulse</div>
                  <div style={{ fontSize: '13px', color: '#1E293B', lineHeight: '1.5' }}>
                    ✅ <strong>SITE BACK ONLINE</strong><br />
                    <span style={{ color: '#16A34A', fontWeight: '600' }}>myshop.com</span> is responding<br />
                    <span style={{ color: '#94A3B8', fontSize: '12px' }}>Downtime: 4 minutes 12 seconds</span>
                  </div>
                </div>
                <div style={{ fontSize: '10px', color: '#94A3B8', marginTop: '4px', marginLeft: '4px' }}>2:38 PM ✓✓</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
