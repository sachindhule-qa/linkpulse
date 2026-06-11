'use client'
import { useState } from 'react'

export default function VideoDemo() {
  const [playing, setPlaying] = useState(false)

  return (
    <section style={{ background: '#FFFFFF', padding: '88px 24px', borderTop: '1px solid #F1F5F9' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
        <div style={{ display: 'inline-block', background: '#EEF2FF', border: '1px solid #C7D2FE', borderRadius: '20px', padding: '5px 14px', fontSize: '12px', fontWeight: '600', color: '#6366F1', marginBottom: '16px' }}>
          PRODUCT DEMO
        </div>
        <h2 style={{ fontSize: 'clamp(26px,4vw,40px)', fontWeight: '800', color: '#0F172A', letterSpacing: '-0.5px', margin: '0 0 12px' }}>
          See LinkPulse <span className="gradient-text">in action</span>
        </h2>
        <p style={{ fontSize: '16px', color: '#64748B', marginBottom: '40px', lineHeight: '1.6' }}>
          Watch how LinkPulse monitors your site and delivers instant alerts in under 2 minutes.
        </p>

        <div
          onClick={() => setPlaying(true)}
          style={{ position: 'relative', borderRadius: '20px', overflow: 'hidden', aspectRatio: '16/9', cursor: playing ? 'default' : 'pointer', background: '#0F172A', boxShadow: '0 32px 80px rgba(15,23,42,0.2)' }}>

          {playing ? (
            <iframe
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 'none' }}
              allow="autoplay; fullscreen" />
          ) : (
            <>
              {/* Blurred fake dashboard preview */}
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, #1E293B, #0F172A)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {/* Fake monitor rows blurred */}
                <div style={{ position: 'absolute', inset: '24px', display: 'flex', flexDirection: 'column', gap: '8px', filter: 'blur(2px)', opacity: 0.4 }}>
                  {['myshop.com', 'api.myapp.com', 'blog.example.com', 'store.brand.com'].map((name, i) => (
                    <div key={i} style={{ background: 'rgba(255,255,255,0.08)', borderRadius: '10px', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: i === 1 ? '#EF4444' : '#10B981' }} />
                      <div style={{ flex: 1, height: '12px', background: 'rgba(255,255,255,0.15)', borderRadius: '6px' }} />
                      <div style={{ width: '60px', height: '12px', background: 'rgba(255,255,255,0.1)', borderRadius: '6px' }} />
                    </div>
                  ))}
                </div>

                {/* Play button */}
                <div style={{ position: 'relative', zIndex: 2 }}>
                  {/* Glow ring */}
                  <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '100px', height: '100px', borderRadius: '50%', background: 'rgba(99,102,241,0.2)', animation: 'ping-slow 2s ease-in-out infinite' }} />
                  <div
                    style={{ width: '72px', height: '72px', borderRadius: '50%', background: 'linear-gradient(135deg, #3B82F6, #6366F1)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 16px 40px rgba(99,102,241,0.5)', transition: 'all 0.3s ease', position: 'relative' }}
                    onMouseOver={e => { (e.currentTarget as HTMLElement).style.transform = 'scale(1.1)' }}
                    onMouseOut={e => { (e.currentTarget as HTMLElement).style.transform = 'scale(1)' }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Label */}
              <div style={{ position: 'absolute', bottom: '24px', left: '50%', transform: 'translateX(-50%)', textAlign: 'center', zIndex: 2 }}>
                <div style={{ fontSize: '16px', fontWeight: '700', color: '#FFFFFF', marginBottom: '4px' }}>Watch how LinkPulse works</div>
                <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.6)' }}>2 minute demo · No signup required</div>
              </div>
            </>
          )}
        </div>
        <style>{`@keyframes ping-slow { 0%{transform:translate(-50%,-50%) scale(1);opacity:.8;} 100%{transform:translate(-50%,-50%) scale(2.2);opacity:0;} }`}</style>
      </div>
    </section>
  )
}
