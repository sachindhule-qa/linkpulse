'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import type { Monitor } from '@/types'
import { formatRelativeTime } from '@/lib/utils'

export default function MonitorCard({ monitor }: { monitor: Monitor }) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => { setTimeout(() => setMounted(true), 100) }, [])

  const isDown = monitor.last_status === 'down'
  const isUp = monitor.last_status === 'up'
  const uptime = monitor.uptime_percentage || 0

  const resColor = !monitor.last_response_time ? '#94A3B8'
    : monitor.last_response_time < 500 ? '#16A34A'
    : monitor.last_response_time < 2000 ? '#D97706' : '#DC2626'

  const resBg = !monitor.last_response_time ? '#F1F5F9'
    : monitor.last_response_time < 500 ? '#DCFCE7'
    : monitor.last_response_time < 2000 ? '#FFFBEB' : '#FEE2E2'

  return (
    <Link href={`/dashboard/monitors/${monitor.id}`} style={{ textDecoration: 'none' }}>
      <div className="card-light"
        style={{
          padding: '20px',
          border: isDown ? '1.5px solid #FECACA' : '1px solid #E8EEF8',
          background: isDown ? '#FFFAFA' : '#FFFFFF',
          boxShadow: isDown ? '0 4px 20px rgba(239,68,68,0.08)' : '0 2px 16px rgba(99,102,241,0.06)',
        }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px', marginBottom: '16px' }}>
          <div style={{ minWidth: 0, flex: 1 }}>
            <h3 style={{ fontSize: '14px', fontWeight: '700', color: '#1E293B', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{monitor.name}</h3>
            <p style={{ fontSize: '12px', color: '#94A3B8', margin: '3px 0 0', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{monitor.url}</p>
          </div>
          {/* Status badge */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '4px 10px', borderRadius: '20px', background: isDown ? '#FEE2E2' : isUp ? '#DCFCE7' : '#F1F5F9', border: `1px solid ${isDown ? '#FECACA' : isUp ? '#BBF7D0' : '#E2E8F0'}`, flexShrink: 0 }}>
            <div style={{ position: 'relative', width: '7px', height: '7px' }}>
              <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: isDown ? '#EF4444' : isUp ? '#10B981' : '#94A3B8' }} />
              {(isUp || isDown) && <div style={{ position: 'absolute', top: 0, left: 0, width: '7px', height: '7px', borderRadius: '50%', background: isDown ? '#EF4444' : '#10B981', animation: 'ping-card 2s ease-in-out infinite' }} />}
            </div>
            <span style={{ fontSize: '11px', fontWeight: '700', color: isDown ? '#DC2626' : isUp ? '#16A34A' : '#64748B' }}>
              {!monitor.is_active ? 'PAUSED' : isDown ? 'DOWN' : isUp ? 'UP' : 'UNKNOWN'}
            </span>
          </div>
        </div>

        {/* Uptime bar */}
        <div style={{ marginBottom: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
            <span style={{ fontSize: '11px', color: '#94A3B8', fontWeight: '500' }}>Uptime</span>
            <span style={{ fontSize: '12px', fontWeight: '700', color: uptime >= 99 ? '#16A34A' : uptime >= 95 ? '#D97706' : '#DC2626' }}>{uptime.toFixed(1)}%</span>
          </div>
          <div className="uptime-bar-bg">
            <div className="uptime-bar" style={{
              width: mounted ? `${uptime}%` : '0%',
              background: uptime >= 99 ? 'linear-gradient(90deg,#10B981,#059669)' : uptime >= 95 ? 'linear-gradient(90deg,#F59E0B,#D97706)' : 'linear-gradient(90deg,#EF4444,#DC2626)'
            }} />
          </div>
        </div>

        {/* Bottom stats */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', paddingTop: '14px', borderTop: '1px solid #F1F5F9' }}>
          <div style={{ background: resBg, borderRadius: '8px', padding: '8px 10px' }}>
            <p style={{ fontSize: '11px', color: '#94A3B8', margin: '0 0 2px', fontWeight: '500' }}>Response</p>
            <p style={{ fontSize: '13px', fontWeight: '700', color: resColor, margin: 0 }}>
              {monitor.last_response_time ? `${monitor.last_response_time}ms` : '—'}
            </p>
          </div>
          <div style={{ background: '#F8FAFF', borderRadius: '8px', padding: '8px 10px' }}>
            <p style={{ fontSize: '11px', color: '#94A3B8', margin: '0 0 2px', fontWeight: '500' }}>Last Check</p>
            <p style={{ fontSize: '13px', fontWeight: '600', color: '#475569', margin: 0 }}>
              {monitor.last_checked ? formatRelativeTime(monitor.last_checked) : 'Never'}
            </p>
          </div>
        </div>
      </div>
      <style>{`@keyframes ping-card { 0%{transform:scale(1);opacity:.8;} 100%{transform:scale(2.5);opacity:0;} }`}</style>
    </Link>
  )
}
