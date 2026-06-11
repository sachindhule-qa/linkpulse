'use client'
import { useState } from 'react'
import toast from 'react-hot-toast'
import Button from '@/components/ui/Button'
import type { Plan } from '@/types'
import { PLAN_LIMITS } from '@/types'

export default function ProfileSettings({ plan, whatsappNumber, onUpdate }: { plan: Plan; whatsappNumber: string | null; onUpdate: () => void }) {
  const [number, setNumber] = useState(whatsappNumber || '')
  const [loading, setLoading] = useState(false)
  const canUse = PLAN_LIMITS[plan].whatsapp

  const handleSave = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/profile', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ whatsapp_number: number || null }) })
      if (!res.ok) throw new Error()
      toast.success('Saved!')
      onUpdate()
    } catch { toast.error('Failed to save') }
    finally { setLoading(false) }
  }

  return (
    <div style={{ background: '#FFFFFF', border: '1px solid #E8EEF8', borderRadius: '16px', padding: '20px', minWidth: '240px', maxWidth: '280px', boxShadow: '0 2px 12px rgba(99,102,241,0.06)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
        <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#DCFCE7', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px' }}>💬</div>
        <h3 style={{ fontSize: '14px', fontWeight: '700', color: '#1E293B', margin: 0 }}>WhatsApp Alerts</h3>
      </div>

      {canUse ? (
        <>
          <input type="tel" value={number} onChange={e => setNumber(e.target.value)}
            placeholder="+91 98765 43210" className="input-style"
            style={{ marginBottom: '10px', fontSize: '14px' }} />
          <Button onClick={handleSave} loading={loading} size="sm" style={{ width: '100%' }}>Save Number</Button>
          {whatsappNumber && <p style={{ fontSize: '12px', color: '#16A34A', marginTop: '8px', textAlign: 'center', fontWeight: '600' }}>✓ Active: {whatsappNumber}</p>}
        </>
      ) : (
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontSize: '13px', color: '#94A3B8', marginBottom: '12px', lineHeight: '1.5' }}>WhatsApp alerts need Pro plan</p>
          <a href="/pricing" style={{ textDecoration: 'none' }}>
            <button className="btn-gradient" style={{ padding: '9px 16px', borderRadius: '9px', fontSize: '13px', width: '100%' }}>Upgrade to Pro →</button>
          </a>
        </div>
      )}
    </div>
  )
}
