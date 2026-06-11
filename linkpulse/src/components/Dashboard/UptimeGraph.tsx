'use client'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import type { Check } from '@/types'

export default function UptimeGraph({ checks }: { checks: Check[] }) {
  const data = checks.slice(-48).map(c => ({
    time: new Date(c.checked_at).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    responseTime: c.status === 'up' ? (c.response_time || 0) : 0,
  }))

  if (data.length === 0) return (
    <div style={{ height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94A3B8', fontSize: '14px', background: '#F8FAFF', borderRadius: '12px' }}>
      No data yet — checks will appear here soon
    </div>
  )

  return (
    <div style={{ height: '200px' }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="colorResponse" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366F1" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
          <XAxis dataKey="time" tick={{ fontSize: 11, fill: '#94A3B8' }} interval="preserveStartEnd" />
          <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} />
          <Tooltip contentStyle={{ background: '#FFFFFF', border: '1px solid #E8EEF8', borderRadius: '10px', color: '#1E293B', fontSize: '13px', boxShadow: '0 4px 16px rgba(99,102,241,0.1)' }} formatter={(v: number) => [`${v}ms`, 'Response Time']} />
          <Area type="monotone" dataKey="responseTime" stroke="#6366F1" strokeWidth={2.5} fill="url(#colorResponse)" dot={false} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
