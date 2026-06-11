import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'

export default async function StatusPage({ params }: { params: { slug: string } }) {
  const supabase = createClient()
  const { data: monitor } = await supabase.from('monitors').select('*, incidents(*)').eq('slug', params.slug).eq('is_active', true).single()
  if (!monitor) notFound()

  const isUp = monitor.last_status === 'up'
  const incidents = (monitor.incidents || []).filter((i: {is_resolved:boolean}) => i.is_resolved).slice(0, 5)

  return (
    <div style={{ minHeight: '100vh', background: '#F8FAFF', padding: '60px 24px', fontFamily: 'Inter, sans-serif' }}>
      <div style={{ maxWidth: '680px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h1 style={{ fontSize: '28px', fontWeight: '800', color: '#0F172A', marginBottom: '6px' }}>{monitor.name}</h1>
          <p style={{ fontSize: '14px', color: '#94A3B8' }}>{monitor.url}</p>
        </div>

        {/* Status banner */}
        <div style={{ borderRadius: '20px', padding: '32px', textAlign: 'center', marginBottom: '24px', background: isUp ? '#F0FDF4' : '#FFF5F5', border: `1.5px solid ${isUp ? '#BBF7D0' : '#FECACA'}`, boxShadow: `0 4px 24px ${isUp ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.08)'}` }}>
          <div style={{ fontSize: '44px', marginBottom: '12px' }}>{isUp ? '✅' : '🔴'}</div>
          <h2 style={{ fontSize: '22px', fontWeight: '800', color: isUp ? '#16A34A' : '#DC2626', margin: '0 0 6px' }}>
            {isUp ? 'All Systems Operational' : 'Service Disruption Detected'}
          </h2>
          <p style={{ fontSize: '13px', color: '#94A3B8', margin: 0 }}>
            Last checked: {monitor.last_checked ? new Date(monitor.last_checked).toLocaleString('en-IN') : 'Never'}
          </p>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '24px' }}>
          <div style={{ background: '#FFFFFF', border: '1px solid #E8EEF8', borderRadius: '14px', padding: '20px', textAlign: 'center', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
            <div style={{ fontSize: '30px', fontWeight: '800', color: '#16A34A' }}>{monitor.uptime_percentage?.toFixed(2) || '100.00'}%</div>
            <div style={{ fontSize: '13px', color: '#94A3B8', marginTop: '4px', fontWeight: '500' }}>Uptime (30 days)</div>
          </div>
          <div style={{ background: '#FFFFFF', border: '1px solid #E8EEF8', borderRadius: '14px', padding: '20px', textAlign: 'center', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
            <div style={{ fontSize: '30px', fontWeight: '800', color: '#6366F1' }}>{monitor.last_response_time || '—'}{monitor.last_response_time ? 'ms' : ''}</div>
            <div style={{ fontSize: '13px', color: '#94A3B8', marginTop: '4px', fontWeight: '500' }}>Response Time</div>
          </div>
        </div>

        {/* Incidents */}
        {incidents.length > 0 && (
          <div style={{ background: '#FFFFFF', border: '1px solid #E8EEF8', borderRadius: '16px', padding: '24px', marginBottom: '24px', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
            <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#1E293B', margin: '0 0 16px' }}>Recent Incidents</h3>
            {incidents.map((inc: {id:string;started_at:string;duration_minutes:number}) => (
              <div key={inc.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #F8FAFF', fontSize: '13px' }}>
                <span style={{ color: '#64748B', fontWeight: '500' }}>{new Date(inc.started_at).toLocaleDateString('en-IN')}</span>
                <span style={{ color: '#D97706', fontWeight: '600', background: '#FFFBEB', padding: '2px 8px', borderRadius: '6px' }}>{inc.duration_minutes}m downtime</span>
              </div>
            ))}
          </div>
        )}

        {/* Footer */}
        <div style={{ textAlign: 'center', paddingTop: '20px', borderTop: '1px solid #F1F5F9' }}>
          <a href="/" style={{ fontSize: '13px', color: '#94A3B8', textDecoration: 'none' }}>
            Powered by <span style={{ color: '#6366F1', fontWeight: '700' }}>LinkPulse</span> — Free website monitoring
          </a>
        </div>
      </div>
    </div>
  )
}
