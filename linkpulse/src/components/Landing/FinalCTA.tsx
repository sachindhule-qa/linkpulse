'use client'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

export default function FinalCTA() {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section ref={ref} style={{ background: 'linear-gradient(135deg, #1E3A5F 0%, #1E293B 50%, #1E1B4B 100%)', padding: '100px 24px', position: 'relative', overflow: 'hidden' }}>
      {/* Background orbs */}
      <div className="orb-1" style={{ position: 'absolute', top: '-100px', left: '10%', width: '500px', height: '500px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <div className="orb-2" style={{ position: 'absolute', bottom: '-80px', right: '5%', width: '400px', height: '400px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: '680px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <div
          style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(28px)', transition: 'all 0.7s cubic-bezier(0.16,1,0.3,1)' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.3)', borderRadius: '20px', padding: '6px 16px', fontSize: '13px', color: '#34D399', fontWeight: '600', marginBottom: '28px' }}>
            <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#10B981', display: 'inline-block', animation: 'ping-slow 2s ease-in-out infinite' }} />
            Free forever · No credit card
          </div>

          <h2 style={{ fontSize: 'clamp(30px,5vw,52px)', fontWeight: '800', color: '#FFFFFF', letterSpacing: '-1.5px', margin: '0 0 20px', lineHeight: '1.1' }}>
            Start monitoring your site<br />
            <span className="gradient-text">in the next 60 seconds</span>
          </h2>

          <p style={{ fontSize: '18px', color: 'rgba(255,255,255,0.65)', lineHeight: '1.7', marginBottom: '40px' }}>
            Join hundreds of businesses that know about downtime before their customers do.
            Set up in under a minute — no technical knowledge needed.
          </p>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/auth/login" style={{ textDecoration: 'none' }}>
              <button className="btn-gradient" style={{ padding: '16px 36px', borderRadius: '14px', fontSize: '16px', fontWeight: '700' }}>
                Create free account →
              </button>
            </Link>
            <Link href="/pricing" style={{ textDecoration: 'none' }}>
              <button style={{ padding: '16px 28px', borderRadius: '14px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.8)', fontSize: '16px', fontWeight: '500', cursor: 'pointer', transition: 'all 0.2s', backdropFilter: 'blur(4px)' }}
                onMouseOver={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.14)')}
                onMouseOut={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.08)')}>
                View pricing
              </button>
            </Link>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '32px', marginTop: '48px', flexWrap: 'wrap' }}>
            {[
              { val: '500+', label: 'Sites Monitored' },
              { val: '60s', label: 'Alert Speed' },
              { val: '₹0', label: 'To Get Started' },
            ].map(stat => (
              <div key={stat.label} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '28px', fontWeight: '800', color: '#FFFFFF', letterSpacing: '-0.5px' }}>{stat.val}</div>
                <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)', marginTop: '2px', fontWeight: '500' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`@keyframes ping-slow { 0%{transform:scale(1);opacity:.8;} 100%{transform:scale(2.5);opacity:0;} }`}</style>
    </section>
  )
}
