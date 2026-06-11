import type { Incident } from '@/types'
export default function IncidentList({ incidents }: { incidents: Incident[] }) {
  if (incidents.length === 0) return (
    <div style={{ background: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: '14px', padding: '32px', textAlign: 'center' }}>
      <div style={{ fontSize: '32px', marginBottom: '8px' }}>🎉</div>
      <p style={{ color: '#16A34A', fontSize: '15px', fontWeight: '700', margin: 0 }}>No incidents recorded</p>
      <p style={{ color: '#94A3B8', fontSize: '13px', margin: '4px 0 0' }}>Your site has been running smoothly</p>
    </div>
  )
  return (
    <div>
      {incidents.map(inc => (
        <div key={inc.id} style={{ background: '#FFFFFF', border: `1px solid ${inc.is_resolved ? '#BBF7D0' : '#FECACA'}`, borderLeft: `4px solid ${inc.is_resolved ? '#10B981' : '#EF4444'}`, borderRadius: '12px', padding: '16px 20px', marginBottom: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <span style={{ fontSize: '13px', fontWeight: '700', color: inc.is_resolved ? '#16A34A' : '#DC2626' }}>{inc.is_resolved ? '✓ Resolved' : '● Ongoing'}</span>
                {inc.duration_minutes && <span style={{ fontSize: '12px', color: '#94A3B8', background: '#F8FAFF', padding: '2px 8px', borderRadius: '6px', border: '1px solid #E2E8F0' }}>{inc.duration_minutes}m downtime</span>}
              </div>
              <span style={{ fontSize: '12px', color: '#94A3B8' }}>Started: {new Date(inc.started_at).toLocaleString('en-IN')}</span>
            </div>
            {inc.resolved_at && <span style={{ fontSize: '12px', color: '#94A3B8' }}>Resolved: {new Date(inc.resolved_at).toLocaleString('en-IN')}</span>}
          </div>
        </div>
      ))}
    </div>
  )
}
