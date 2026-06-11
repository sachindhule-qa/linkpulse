export type Plan = 'free' | 'pro' | 'agency'
export type MonitorStatus = 'up' | 'down' | 'unknown'

export interface Profile {
  id: string
  email: string
  whatsapp_number: string | null
  plan: Plan
  stripe_customer_id: string | null
  stripe_subscription_id: string | null
  created_at: string
}

export interface Monitor {
  id: string
  user_id: string
  url: string
  name: string
  slug: string
  interval_minutes: number
  is_active: boolean
  last_status: MonitorStatus
  last_checked: string | null
  last_response_time: number | null
  uptime_percentage: number
  created_at: string
}

export interface Incident {
  id: string
  monitor_id: string
  started_at: string
  resolved_at: string | null
  duration_minutes: number | null
  is_resolved: boolean
}

export interface Check {
  id: string
  monitor_id: string
  checked_at: string
  status: MonitorStatus
  response_time: number | null
  status_code: number | null
}

export const PLAN_LIMITS = {
  free: { monitors: 1, interval: 5, whatsapp: false, history_days: 7 },
  pro: { monitors: 10, interval: 1, whatsapp: true, history_days: 30 },
  agency: { monitors: 50, interval: 1, whatsapp: true, history_days: 90 },
} as const

export const PLAN_PRICES = {
  pro: { price: 9, priceId: process.env.STRIPE_PRO_PRICE_ID },
  agency: { price: 29, priceId: process.env.STRIPE_AGENCY_PRICE_ID },
} as const
