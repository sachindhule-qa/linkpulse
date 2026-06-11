interface Day { date: string; status: 'up' | 'down' | 'partial' | 'unknown' }
export default function UptimeCalendar({ days }: { days: Day[] }) {
  const colors = { up: '#10B981', down: '#EF4444', partial: '#F59E0B', unknown: '#E2E8F0' }
  return (
    <div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3px' }}>
        {days.map(day => (
          <div key={day.date} title={`${day.date}: ${day.status}`}
            style={{ width: '12px', height: '12px', borderRadius: '3px', background: colors[day.status], cursor: 'pointer', transition: 'transform 0.1s', flexShrink: 0 }}
            onMouseOver={e => (e.currentTarget.style.transform = 'scale(1.4)')}
            onMouseOut={e => (e.currentTarget.style.transform = 'scale(1)')}
          />
        ))}
      </div>
      <div style={{ display: 'flex', gap: '16px', marginTop: '12px' }}>
        {[['#10B981','Up'],['#EF4444','Down'],['#F59E0B','Partial'],['#E2E8F0','No data']].map(([color,label]) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <div style={{ width: '10px', height: '10px', borderRadius: '2px', background: color }} />
            <span style={{ fontSize: '11px', color: '#94A3B8', fontWeight: '500' }}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
