'use client'
import { useEffect, useState, useCallback } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import toast from 'react-hot-toast'
import Button from '@/components/ui/Button'
import Spinner from '@/components/ui/Spinner'
import Badge from '@/components/ui/Badge'
import UptimeGraph from '@/components/Dashboard/UptimeGraph'
import UptimeCalendar from '@/components/Dashboard/UptimeCalendar'
import IncidentList from '@/components/Dashboard/IncidentList'
import { createClient } from '@/lib/supabase/client'
import type { Monitor, Check, Incident } from '@/types'
import { formatRelativeTime } from '@/lib/utils'

function buildCalendarData(checks: Check[]) {
  const days = []
  const now = new Date()
  for (let i = 89; i >= 0; i--) {
    const date = new Date(now); date.setDate(date.getDate() - i)
    const ds = date.toISOString().split('T')[0]
    const dc = checks.filter(c => c.checked_at.startsWith(ds))
    let status: 'up'|'down'|'partial'|'unknown' = 'unknown'
    if (dc.length > 0) {
      const dn = dc.filter(c => c.status === 'down').length
      status = dn === 0 ? 'up' : dn === dc.length ? 'down' : 'partial'
    }
    days.push({ date: ds, status })
  }
  return days
}

export default function MonitorDetailPage() {
  const params = useParams(); const router = useRouter(); const id = params.id as string
  const [monitor, setMonitor] = useState<Monitor | null>(null)
  const [checks, setChecks] = useState<Check[]>([])
  const [calChecks, setCalChecks] = useState<Check[]>([])
  const [incidents, setIncidents] = useState<Incident[]>([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(false)
  const [editName, setEditName] = useState('')
  const [acting, setActing] = useState(false)

  const fetchData = useCallback(async () => {
    const sb = createClient()
    const [mR, cR, calR, iR] = await Promise.all([
      sb.from('monitors').select('*').eq('id', id).single(),
      sb.from('checks').select('*').eq('monitor_id', id).gte('checked_at', new Date(Date.now()-86400000).toISOString()).order('checked_at', { ascending: true }),
      sb.from('checks').select('*').eq('monitor_id', id).gte('checked_at', new Date(Date.now()-90*86400000).toISOString()).order('checked_at', { ascending: true }),
      sb.from('incidents').select('*').eq('monitor_id', id).order('started_at', { ascending: false }).limit(20),
    ])
    if (mR.data) { setMonitor(mR.data); setEditName(mR.data.name) }
    if (cR.data) setChecks(cR.data)
    if (calR.data) setCalChecks(calR.data)
    if (iR.data) setIncidents(iR.data)
    setLoading(false)
  }, [id])

  useEffect(() => { fetchData() }, [fetchData])

  const handleToggle = async () => {
    if (!monitor) return; setActing(true)
    try {
      const res = await fetch(`/api/monitors/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ is_active: !monitor.is_active }) })
      if (!res.ok) throw new Error()
      toast.success(monitor.is_active ? 'Paused' : 'Resumed'); fetchData()
    } catch { toast.error('Failed') } finally { setActing(false) }
  }

  const handleDelete = async () => {
    if (!confirm('Delete this monitor?')) return; setActing(true)
    try {
      const res = await fetch(`/api/monitors/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error()
      toast.success('Deleted'); router.push('/dashboard')
    } catch { toast.error('Failed'); setActing(false) }
  }

  const handleSaveName = async () => {
    setActing(true)
    try {
      const res = await fetch(`/api/monitors/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: editName }) })
      if (!res.ok) throw new Error()
      toast.success('Updated'); setEditing(false); fetchData()
    } catch { toast.error('Failed') } finally { setActing(false) }
  }

  if (loading) return <div style={{ minHeight: '100vh', background: '#F8FAFF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Spinner size="lg" /></div>
  if (!monitor) return <div style={{ minHeight: '100vh', background: '#F8FAFF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '16px' }}><p style={{ color: '#94A3B8' }}>Monitor not found</p><Link href="/dashboard"><Button variant="secondary">← Back</Button></Link></div>

  const calDays = buildCalendarData(calChecks)
  const resColor = !monitor.last_response_time ? '#1E293B' : monitor.last_response_time < 500 ? '#16A34A' : monitor.last_response_time < 2000 ? '#D97706' : '#DC2626'

  return (
    <div style={{ minHeight: '100vh', background: '#F8FAFF', padding: '32px 24px' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

        <Link href="/dashboard" style={{ color: '#6366F1', textDecoration: 'none', fontSize: '14px', fontWeight: '600', display: 'inline-flex', alignItems: 'center', gap: '4px', marginBottom: '24px' }}>← Dashboard</Link>

        {/* Header */}
        <div className="fade-up" style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '16px', flexWrap: 'wrap', marginBottom: '28px' }}>
          <div>
            {editing ? (
              <div style={{ display: 'flex', gap: '8px', marginBottom: '8px', alignItems: 'center' }}>
                <input value={editName} onChange={e => setEditName(e.target.value)} className="input-style" style={{ fontSize: '20px', fontWeight: '700', maxWidth: '280px' }} />
                <Button size="sm" onClick={handleSaveName} loading={acting}>Save</Button>
                <Button size="sm" variant="ghost" onClick={() => setEditing(false)}>Cancel</Button>
              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                <h1 style={{ fontSize: '24px', fontWeight: '800', color: '#0F172A', margin: 0 }}>{monitor.name}</h1>
                <button onClick={() => setEditing(true)} style={{ background: 'none', border: 'none', color: '#94A3B8', cursor: 'pointer', fontSize: '16px' }}>✏️</button>
              </div>
            )}
            <p style={{ fontSize: '14px', color: '#94A3B8', margin: '0 0 10px' }}>{monitor.url}</p>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <Badge status={monitor.is_active ? monitor.last_status : 'paused'} />
              <span style={{ fontSize: '13px', color: '#94A3B8' }}>Last checked: {monitor.last_checked ? formatRelativeTime(monitor.last_checked) : 'Never'}</span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <Button variant="secondary" size="sm" onClick={handleToggle} loading={acting}>{monitor.is_active ? '⏸ Pause' : '▶ Resume'}</Button>
            <Button variant="danger" size="sm" onClick={handleDelete} loading={acting}>🗑 Delete</Button>
          </div>
        </div>

        {/* Stats */}
        <div className="fade-up delay-100" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: '12px', marginBottom: '20px' }}>
          {[
            { label: 'Uptime (30d)', value: `${monitor.uptime_percentage.toFixed(2)}%`, color: monitor.uptime_percentage >= 99 ? '#16A34A' : '#D97706', bg: '#F0FDF4', border: '#BBF7D0' },
            { label: 'Response Time', value: monitor.last_response_time ? `${monitor.last_response_time}ms` : '—', color: resColor, bg: '#EEF2FF', border: '#C7D2FE' },
            { label: 'Check Interval', value: `${monitor.interval_minutes} min`, color: '#6366F1', bg: '#F0F9FF', border: '#BAE6FD' },
            { label: 'Status', value: monitor.is_active ? monitor.last_status.toUpperCase() : 'PAUSED', color: monitor.last_status === 'up' ? '#16A34A' : '#DC2626', bg: '#FFFBEB', border: '#FDE68A' },
          ].map(s => (
            <div key={s.label} style={{ background: s.bg, border: `1px solid ${s.border}`, borderRadius: '14px', padding: '20px' }}>
              <p style={{ fontSize: '12px', color: '#94A3B8', margin: '0 0 6px', fontWeight: '500' }}>{s.label}</p>
              <p style={{ fontSize: '24px', fontWeight: '800', color: s.color, margin: 0, letterSpacing: '-0.5px' }}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* Graph */}
        <div className="fade-up delay-200" style={{ background: '#FFFFFF', border: '1px solid #E8EEF8', borderRadius: '16px', padding: '24px', marginBottom: '16px', boxShadow: '0 2px 16px rgba(99,102,241,0.06)' }}>
          <h2 style={{ fontSize: '16px', fontWeight: '700', color: '#1E293B', margin: '0 0 20px' }}>Response Time (24h)</h2>
          <UptimeGraph checks={checks} />
        </div>

        {/* Calendar */}
        <div className="fade-up delay-300" style={{ background: '#FFFFFF', border: '1px solid #E8EEF8', borderRadius: '16px', padding: '24px', marginBottom: '16px', boxShadow: '0 2px 16px rgba(99,102,241,0.06)' }}>
          <h2 style={{ fontSize: '16px', fontWeight: '700', color: '#1E293B', margin: '0 0 20px' }}>90-Day Uptime History</h2>
          <UptimeCalendar days={calDays} />
        </div>

        {/* Incidents */}
        <div className="fade-up delay-400">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h2 style={{ fontSize: '16px', fontWeight: '700', color: '#1E293B', margin: 0 }}>Incident History</h2>
            {monitor.slug && <Link href={`/status/${monitor.slug}`} target="_blank" style={{ fontSize: '13px', color: '#6366F1', textDecoration: 'none', fontWeight: '600' }}>View status page →</Link>}
          </div>
          <IncidentList incidents={incidents} />
        </div>
      </div>
    </div>
  )
}
