'use client'

import { useState } from 'react'
import toast from 'react-hot-toast'
import Modal from '@/components/ui/Modal'
import Button from '@/components/ui/Button'
import type { Plan } from '@/types'
import { PLAN_LIMITS } from '@/types'

interface AddMonitorModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
  plan: Plan
  whatsappNumber: string | null
}

export default function AddMonitorModal({
  isOpen,
  onClose,
  onSuccess,
  plan,
  whatsappNumber,
}: AddMonitorModalProps) {
  const [name, setName] = useState('')
  const [url, setUrl] = useState('')
  const [interval, setInterval] = useState(5)
  const [loading, setLoading] = useState(false)

  const limits = PLAN_LIMITS[plan]
  const isFree = plan === 'free'

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const res = await fetch('/api/monitors', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name || undefined,
          url,
          interval_minutes: isFree ? 5 : interval,
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Failed to create monitor')
      }

      toast.success('Monitor created successfully!')
      setName('')
      setUrl('')
      setInterval(5)
      onSuccess()
      onClose()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add New Monitor">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700">
            Website Name <span className="text-gray-400">(optional)</span>
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="My Website"
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>

        <div>
          <label htmlFor="url" className="block text-sm font-medium text-gray-700">
            URL <span className="text-red-500">*</span>
          </label>
          <input
            id="url"
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com"
            required
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>

        <div>
          <label htmlFor="interval" className="block text-sm font-medium text-gray-700">
            Check Interval
          </label>
          <select
            id="interval"
            value={isFree ? 5 : interval}
            onChange={(e) => setInterval(Number(e.target.value))}
            disabled={isFree}
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary disabled:bg-gray-50 disabled:text-gray-500"
          >
            <option value={1}>Every 1 minute</option>
            <option value={5}>Every 5 minutes</option>
            <option value={15}>Every 15 minutes</option>
            <option value={30}>Every 30 minutes</option>
          </select>
          {isFree && (
            <p className="mt-1 text-xs text-amber-600">
              Free plan: 5-minute checks. <a href="/pricing" className="underline">Upgrade to Pro</a> for 1-minute checks.
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            WhatsApp Alerts
          </label>
          <div className="mt-1 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-500">
            {isFree ? (
              <span>
                🔒 Upgrade to <a href="/pricing" className="text-primary underline">Pro</a> for WhatsApp alerts
              </span>
            ) : whatsappNumber ? (
              <span>Alerts will be sent to {whatsappNumber}</span>
            ) : (
              <span>Set your WhatsApp number in dashboard settings</span>
            )}
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <Button type="button" variant="secondary" onClick={onClose} className="flex-1">
            Cancel
          </Button>
          <Button type="submit" loading={loading} className="flex-1">
            Add Monitor
          </Button>
        </div>
      </form>
    </Modal>
  )
}
