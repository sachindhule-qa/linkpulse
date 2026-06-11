type BadgeStatus = 'up' | 'down' | 'unknown' | 'paused'
export default function Badge({ status }: { status: BadgeStatus }) {
  const c = {
    up: { bg: '#DCFCE7', border: '#BBF7D0', color: '#16A34A', label: 'UP' },
    down: { bg: '#FEE2E2', border: '#FECACA', color: '#DC2626', label: 'DOWN' },
    unknown: { bg: '#F1F5F9', border: '#E2E8F0', color: '#64748B', label: 'UNKNOWN' },
    paused: { bg: '#FFFBEB', border: '#FDE68A', color: '#D97706', label: 'PAUSED' },
  }[status] || { bg: '#F1F5F9', border: '#E2E8F0', color: '#64748B', label: 'UNKNOWN' }
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', background: c.bg, border: `1px solid ${c.border}`, color: c.color, fontSize: '11px', fontWeight: '700', padding: '3px 9px', borderRadius: '20px' }}>
      <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: c.color, display: 'inline-block' }} />{c.label}
    </span>
  )
}
