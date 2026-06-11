import Stripe from 'stripe'
import type { Plan } from '@/types'

export function getStripe() {
  if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error('STRIPE_SECRET_KEY is not configured')
  }
  return new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: '2025-02-24.acacia',
  })
}

export const STRIPE_PLANS: Record<'pro' | 'agency', { name: string; price: number; priceEnvKey: string }> = {
  pro: {
    name: 'Pro',
    price: 9,
    priceEnvKey: 'STRIPE_PRO_PRICE_ID',
  },
  agency: {
    name: 'Agency',
    price: 29,
    priceEnvKey: 'STRIPE_AGENCY_PRICE_ID',
  },
}

export function getPriceId(plan: 'pro' | 'agency'): string {
  const priceId = plan === 'pro'
    ? process.env.STRIPE_PRO_PRICE_ID
    : process.env.STRIPE_AGENCY_PRICE_ID

  if (!priceId) {
    throw new Error(`Price ID not configured for ${plan} plan`)
  }
  return priceId
}

export function planFromPriceId(priceId: string): Plan | null {
  if (priceId === process.env.STRIPE_PRO_PRICE_ID) return 'pro'
  if (priceId === process.env.STRIPE_AGENCY_PRICE_ID) return 'agency'
  return null
}
