'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import toast from 'react-hot-toast'
import Button from '@/components/ui/Button'
import Spinner from '@/components/ui/Spinner'
import Badge from '@/components/ui/Badge'
import type { Monitor } from '@/types'
import { formatRelativeTime } from '@/lib/utils'

export default function MonitorsPage() {
  const [monitors, setMonitors] = useState<Monitor[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/monitors')
      .then((res) => res.json())
      .then((data) => setMonitors(data.monitors || []))
      .catch(() => toast.error('Failed to load monitors'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center">
        <Spinner size="lg" />
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">All Monitors</h1>
          <p className="mt-1 text-sm text-gray-500">{monitors.length} monitor(s)</p>
        </div>
        <Link href="/dashboard">
          <Button variant="secondary">← Dashboard</Button>
        </Link>
      </div>

      <div className="mt-8 overflow-hidden rounded-xl border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase text-gray-500">Name</th>
              <th className="hidden px-4 py-3 text-left text-xs font-medium uppercase text-gray-500 sm:table-cell">URL</th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase text-gray-500">Status</th>
              <th className="hidden px-4 py-3 text-left text-xs font-medium uppercase text-gray-500 md:table-cell">Uptime</th>
              <th className="hidden px-4 py-3 text-left text-xs font-medium uppercase text-gray-500 lg:table-cell">Last Check</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {monitors.map((monitor) => (
              <tr key={monitor.id} className="hover:bg-gray-50">
                <td className="px-4 py-3">
                  <Link
                    href={`/dashboard/monitors/${monitor.id}`}
                    className="font-medium text-primary hover:underline"
                  >
                    {monitor.name}
                  </Link>
                </td>
                <td className="hidden max-w-xs truncate px-4 py-3 text-sm text-gray-500 sm:table-cell">
                  {monitor.url}
                </td>
                <td className="px-4 py-3">
                  <Badge status={monitor.is_active ? monitor.last_status : 'paused'} />
                </td>
                <td className="hidden px-4 py-3 text-sm text-gray-900 md:table-cell">
                  {monitor.uptime_percentage.toFixed(1)}%
                </td>
                <td className="hidden px-4 py-3 text-sm text-gray-500 lg:table-cell">
                  {monitor.last_checked ? formatRelativeTime(monitor.last_checked) : 'Never'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {monitors.length === 0 && (
          <div className="p-8 text-center text-sm text-gray-500">
            No monitors found.{' '}
            <Link href="/dashboard" className="text-primary hover:underline">
              Add one from the dashboard
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
