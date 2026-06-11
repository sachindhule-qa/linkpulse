'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'

export default function Hero() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => { setTimeout(() => setMounted(true), 100) }, [])

  return (
    <section style={{ background: 'linear-gradient(135deg, #EEF2FF 0%, #F8FAFF 60%, #F0FDF4 100%)', padding: '90px 24px 100px', position: 'relative', overflow: 'hidden' }}>

      {/* Soft orbs */}
      <div className="orb-1" style={{ position: 'absolute', top: '-80px', left: '5%', width: '600px', height: '600px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(99,102,241,0.1) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <div className="orb-2" style={{ position: 'absolute', bottom: '-100px', right: '5%', width: '500px', height: '500px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: '30%', right: '20%', width: '300px', height: '300px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(16,185,129,0.07) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>

        {/* Live badge */}
        <div className={mounted ? 'fade-up' : ''} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#DCFCE7', border: '1px solid #BBF7D0', borderRadius: '20px', padding: '6px 16px', fontSize: '13px', color: '#16A34A', fontWeight: '600', marginBottom: '32px' }}>
          <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#10B981', display: 'inline-block', animation: 'ping-hero 2s ease-in-out infinite' }} />
          Monitoring 500+ websites right now
        </div>

        {/* Headline */}
        <h1 className={mounted ? 'fade-up delay-100' : ''} style={{ fontSize: 'clamp(36px,6vw,68px)', fontWeight: '800', lineHeight: '1.05', letterSpacing: '-2px', color: '#0F172A', margin: '0 0 24px' }}>
          Know when your site goes down —{' '}
          <span className="gradient-text">before your customers do</span>
        </h1>

        <p className={mounted ? 'fade-up delay-200' : ''} style={{ fontSize: 'clamp(16px,2.5vw,20px)', color: '#64748B', lineHeight: '1.7', maxWidth: '560px', margin: '0 auto 40px' }}>
          Get instant <strong style={{ color: '#16A34A' }}>WhatsApp</strong> + Email alerts within 60 seconds when your website goes down. Free forever for 1 site.
        </p>

        {/* CTAs */}
        <div className={mounted ? 'fade-up delay-300' : ''} style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '16px' }}>
          <Link href="/auth/login" style={{ textDecoration: 'none' }}>
            <button className="btn-gradient" style={{ padding: '15px 30px', borderRadius: '12px', fontSize: '16px', fontWeight: '600' }}>
              Start monitoring free →
            </button>
          </Link>
          <Link href="/pricing" style={{ textDecoration: 'none' }}>
            <button style={{ padding: '15px 30px', borderRadius: '12px', border: '1.5px solid #E2E8F0', background: '#FFFFFF', color: '#64748B', fontSize: '16px', fontWeight: '500', cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.04)', transition: 'all 0.2s' }}>
              View pricing
            </button>
          </Link>
        </div>

        <p className={mounted ? 'fade-up delay-400' : ''} style={{ fontSize: '13px', color: '#94A3B8' }}>
          No credit card required · Setup in 60 seconds · Cancel anytime
        </p>

        {/* Stats */}
        <div className={mounted ? 'fade-up delay-500' : ''} style={{ display: 'flex', justifyContent: 'center', gap: '48px', marginTop: '56px', flexWrap: 'wrap' }}>
          {[
            { value: '500+', label: 'Websites Monitored' },
            { value: '60s', label: 'Alert Speed' },
            { value: '99.9%', label: 'Accuracy' },
            { value: '24/7', label: 'Monitoring' },
          ].map(stat => (
            <div key={stat.label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '30px', fontWeight: '800', color: '#1E293B', letterSpacing: '-0.5px' }}>{stat.value}</div>
              <div style={{ fontSize: '13px', color: '#94A3B8', marginTop: '2px', fontWeight: '500' }}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Dashboard preview */}
        <div className={mounted ? 'fade-up delay-500' : ''} style={{ marginTop: '64px', background: '#FFFFFF', border: '1px solid #E8EEF8', borderRadius: '20px', padding: '24px', maxWidth: '680px', margin: '64px auto 0', boxShadow: '0 24px 64px rgba(99,102,241,0.12)' }}>
          {/* Window dots */}
          <div style={{ display: 'flex', gap: '6px', marginBottom: '20px' }}>
            {['#EF4444','#F59E0B','#10B981'].map(c => <div key={c} style={{ width: '10px', height: '10px', borderRadius: '50%', background: c }} />)}
          </div>
          {/* URL bar */}
          <div style={{ background: '#F8FAFF', border: '1px solid #E2E8F0', borderRadius: '8px', padding: '8px 16px', fontSize: '12px', color: '#94A3B8', marginBottom: '16px', textAlign: 'left' }}>
            🔒 app.linkpulse.io/dashboard
          </div>
          {/* Monitor rows */}
          {[
            { name: 'myshop.com', status: 'up', uptime: '100.0%', ms: '142ms', color: '#10B981' },
            { name: 'api.myapp.com', status: 'down', uptime: '98.2%', ms: 'timeout', color: '#EF4444' },
            { name: 'blog.mysite.com', status: 'up', uptime: '99.9%', ms: '89ms', color: '#10B981' },
          ].map((m, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 14px', background: m.status === 'down' ? '#FFF5F5' : '#F8FAFF', borderRadius: '10px', marginBottom: '8px', border: `1px solid ${m.status === 'down' ? '#FECACA' : '#E8EEF8'}` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: m.color, boxShadow: `0 0 6px ${m.color}` }} />
                <span style={{ fontSize: '13px', fontWeight: '600', color: '#1E293B' }}>{m.name}</span>
              </div>
              <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
                <span style={{ fontSize: '12px', color: '#94A3B8' }}>{m.uptime}</span>
                <span style={{ fontSize: '12px', fontWeight: '600', color: m.color, background: m.status === 'down' ? '#FEE2E2' : '#DCFCE7', padding: '3px 8px', borderRadius: '6px' }}>{m.ms}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`@keyframes ping-hero { 0%{transform:scale(1);opacity:.8;} 100%{transform:scale(2.5);opacity:0;} }`}</style>
    </section>
  )
}
