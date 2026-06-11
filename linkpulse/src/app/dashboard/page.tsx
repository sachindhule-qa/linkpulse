'use client'
import { useEffect, useState, useCallback } from 'react'
import { useSearchParams } from 'next/navigation'
import toast from 'react-hot-toast'
import StatsBar from '@/components/Dashboard/StatsBar'
import MonitorCard from '@/components/Dashboard/MonitorCard'
import AddMonitorModal from '@/components/Dashboard/AddMonitorModal'
import ProfileSettings from '@/components/Dashboard/ProfileSettings'
import type { Monitor, Profile, Plan } from '@/types'

function SkeletonCard() {
  return <div className="skeleton" style={{ height: '168px', borderRadius: '16px' }} />
}

export default function DashboardPage() {
  const searchParams = useSearchParams()
  const [monitors, setMonitors] = useState<Monitor[]>([])
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)

  const fetchData = useCallback(async () => {
    try {
      const [mRes, pRes] = await Promise.all([fetch('/api/monitors'), fetch('/api/profile')])
      if (mRes.ok) setMonitors((await mRes.json()).monitors || [])
      if (pRes.ok) setProfile((await pRes.json()).profile)
    } catch { toast.error('Failed to load data') }
    finally { setLoading(false) }
  }, [])

  useEffect(() => { fetchData() }, [fetchData])
  useEffect(() => { if (searchParams.get('upgraded') === 'true') toast.success('Plan upgraded! 🎉') }, [searchParams])

  const plan = (profile?.plan || 'free') as Plan

  return (
    <div style={{ minHeight: '100vh', background: '#F8FAFF', padding: '32px 24px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Top bar */}
        <div className="fade-up" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '28px', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <h1 style={{ fontSize: '26px', fontWeight: '800', color: '#0F172A', margin: 0, letterSpacing: '-0.5px' }}>Dashboard</h1>
            <p style={{ fontSize: '14px', color: '#94A3B8', margin: '4px 0 0' }}>
              Plan: <span style={{ color: '#6366F1', fontWeight: '600', textTransform: 'capitalize' }}>{plan}</span>
              {plan === 'free' && <span style={{ marginLeft: '8px', fontSize: '12px' }}>• <a href="/pricing" style={{ color: '#F59E0B', textDecoration: 'none', fontWeight: '600' }}>Upgrade for WhatsApp alerts →</a></span>}
            </p>
          </div>
          <button onClick={() => setModalOpen(true)} className="btn-gradient"
            style={{ padding: '11px 22px', borderRadius: '11px', fontSize: '14px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ fontSize: '18px', lineHeight: 1 }}>+</span> Add Monitor
          </button>
        </div>

        {/* Stats + Settings */}
        <div className="fade-up delay-100" style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '16px', marginBottom: '28px', alignItems: 'start' }}>
          <StatsBar monitors={monitors} />
          <ProfileSettings plan={plan} whatsappNumber={profile?.whatsapp_number ?? null} onUpdate={fetchData} />
        </div>

        {/* Monitors */}
        {loading ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
            {[1,2,3].map(i => <SkeletonCard key={i} />)}
          </div>
        ) : monitors.length === 0 ? (
          <div className="fade-up delay-200"
            style={{ background: '#FFFFFF', border: '2px dashed #E2E8F0', borderRadius: '20px', padding: '72px 32px', textAlign: 'center', boxShadow: '0 2px 16px rgba(99,102,241,0.04)' }}>
            <div style={{ fontSize: '60px', marginBottom: '16px' }}>🔍</div>
            <h2 style={{ fontSize: '22px', fontWeight: '700', color: '#1E293B', margin: '0 0 8px' }}>No monitors yet</h2>
            <p style={{ fontSize: '15px', color: '#94A3B8', marginBottom: '28px', lineHeight: '1.6' }}>
              Add your first website to start monitoring uptime 24/7
            </p>
            <button onClick={() => setModalOpen(true)} className="btn-gradient"
              style={{ padding: '13px 32px', borderRadius: '12px', fontSize: '15px', fontWeight: '600' }}>
              Add your first monitor →
            </button>
          </div>
        ) : (
          <div className="fade-up delay-200" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
            {monitors.map(monitor => (
              <MonitorCard key={monitor.id} monitor={monitor} />
            ))}
          </div>
        )}
      </div>

      <AddMonitorModal isOpen={modalOpen} onClose={() => setModalOpen(false)} onSuccess={fetchData} plan={plan} whatsappNumber={profile?.whatsapp_number ?? null} />
    </div>
  )
}
