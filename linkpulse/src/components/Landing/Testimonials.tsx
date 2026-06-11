'use client'
import { useEffect, useRef, useState } from 'react'

const testimonials = [
  {
    quote: "My Shopify store went down for 3 hours during a sale campaign. I had no idea until a customer called me. Now with LinkPulse, I get a WhatsApp message the moment anything goes wrong. Saved me lakhs already.",
    name: 'Priya Mehta',
    role: 'Shopify Store Owner, Mumbai',
    emoji: '👩‍💼',
    stars: 5,
    highlight: 'Saved me lakhs already',
  },
  {
    quote: "I manage websites for 12 clients. Before LinkPulse, I'd find out about downtime from panicked WhatsApps at 2am. Now I get alerted before them, fix it before they notice, and look like a hero every time.",
    name: 'Arjun Sharma',
    role: 'Freelance Developer, Bangalore',
    emoji: '👨‍💻',
    stars: 5,
    highlight: 'look like a hero every time',
  },
  {
    quote: "Our restaurant's online ordering went down on a Sunday evening — peak time. We lost 2 hours of orders. Since setting up LinkPulse, our team gets instant alerts and we've avoided that situation completely.",
    name: 'Kavita Reddy',
    role: 'Restaurant Owner, Pune',
    emoji: '👩‍🍳',
    stars: 5,
    highlight: 'avoided that situation completely',
  },
]

export default function Testimonials() {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section ref={ref} style={{ background: '#F8FAFF', padding: '88px 24px', borderTop: '1px solid #F1F5F9' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <div style={{ display: 'inline-block', background: '#FFFBEB', border: '1px solid #FDE68A', borderRadius: '20px', padding: '5px 14px', fontSize: '12px', fontWeight: '600', color: '#D97706', marginBottom: '16px' }}>
            ⭐ TESTIMONIALS
          </div>
          <h2 style={{ fontSize: 'clamp(26px,4vw,40px)', fontWeight: '800', color: '#0F172A', letterSpacing: '-0.5px', margin: '0 0 12px' }}>
            Real businesses, <span className="gradient-text">real results</span>
          </h2>
          <p style={{ fontSize: '16px', color: '#64748B', maxWidth: '420px', margin: '0 auto', lineHeight: '1.6' }}>
            Join hundreds of Indian businesses who never miss downtime again.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
          {testimonials.map((t, i) => (
            <div key={i}
              style={{
                background: '#FFFFFF', border: '1px solid #E8EEF8', borderRadius: '20px', padding: '28px',
                boxShadow: '0 2px 16px rgba(99,102,241,0.06)',
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(28px)',
                transition: `all 0.6s cubic-bezier(0.16,1,0.3,1) ${i * 0.12}s`,
              }}>
              {/* Stars */}
              <div style={{ display: 'flex', gap: '2px', marginBottom: '18px' }}>
                {Array.from({ length: t.stars }).map((_, s) => (
                  <span key={s} style={{ fontSize: '16px', color: '#F59E0B' }}>★</span>
                ))}
              </div>

              {/* Quote */}
              <p style={{ fontSize: '14px', color: '#374151', lineHeight: '1.75', margin: '0 0 24px', position: 'relative' }}>
                <span style={{ fontSize: '32px', color: '#E2E8F0', lineHeight: 0, verticalAlign: '-0.3em', marginRight: '4px' }}>&ldquo;</span>
                {t.quote}
              </p>

              {/* Highlight pill */}
              <div style={{ display: 'inline-block', background: '#EEF2FF', border: '1px solid #C7D2FE', borderRadius: '20px', padding: '3px 12px', fontSize: '11px', fontWeight: '700', color: '#6366F1', marginBottom: '20px' }}>
                &ldquo;{t.highlight}&rdquo;
              </div>

              {/* Author */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', paddingTop: '16px', borderTop: '1px solid #F1F5F9' }}>
                <div style={{ width: '42px', height: '42px', borderRadius: '50%', background: 'linear-gradient(135deg, #EEF2FF, #E0E7FF)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', border: '1px solid #C7D2FE' }}>
                  {t.emoji}
                </div>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: '700', color: '#1E293B' }}>{t.name}</div>
                  <div style={{ fontSize: '12px', color: '#94A3B8', fontWeight: '500' }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
