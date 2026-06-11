'use client'
import { useEffect, useState } from 'react'
import type { Monitor } from '@/types'

function AnimatedNumber({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    let start = 0
    const step = (ts: number) => {
      if (!start) start = ts
      const p = Math.min((ts - start) / 1200, 1)
      setVal(Math.round((1 - Math.pow(1 - p, 3)) * target))
      if (p < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [target])
  return <>{val}{suffix}</>
}

export default function StatsBar({ monitors }: { monitors: Monitor[] }) {
  const total = monitors.length
  const up = monitors.filter(m => m.last_status === 'up').length
  const down = monitors.filter(m => m.last_status === 'down').length
  const avg = total > 0 ? monitors.reduce((s, m) => s + m.uptime_percentage, 0) / total : 100

  const stats = [
    { label: 'Total Monitors', value: total, suffix: '', icon: '🖥️', bg: '#EEF2FF', border: '#C7D2FE', color: '#6366F1' },
    { label: 'Sites Online', value: up, suffix: '', icon: '✅', bg: '#F0FDF4', border: '#BBF7D0', color: '#16A34A' },
    { label: 'Sites Down', value: down, suffix: '', icon: '🔴', bg: '#FFF5F5', border: '#FECACA', color: '#DC2626' },
    { label: 'Avg Uptime', value: Math.round(avg * 10) / 10, suffix: '%', icon: '📈', bg: '#FFFBEB', border: '#FDE68A', color: '#D97706' },
  ]

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '12px' }}>
      {stats.map((s, i) => (
        <div key={s.label} className="fade-up"
          style={{ background: s.bg, border: `1px solid ${s.border}`, borderRadius: '16px', padding: '20px', animationDelay: `${i * 0.08}s`, boxShadow: '0 2px 12px rgba(0,0,0,0.04)', transition: 'all 0.2s' }}
          onMouseOver={e => (e.currentTarget.style.boxShadow = '0 6px 20px rgba(0,0,0,0.08)')}
          onMouseOut={e => (e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.04)')}>
          <div style={{ fontSize: '20px', marginBottom: '10px' }}>{s.icon}</div>
          <div style={{ fontSize: '28px', fontWeight: '800', color: s.color, lineHeight: 1, letterSpacing: '-0.5px' }}>
            <AnimatedNumber target={s.value} suffix={s.suffix} />
          </div>
          <div style={{ fontSize: '12px', color: '#94A3B8', marginTop: '4px', fontWeight: '500' }}>{s.label}</div>
        </div>
      ))}
    </div>
  )
}
