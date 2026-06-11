'use client'
import { useState } from 'react'

const faqs = [
  { q: 'Do I need to sign up to check if a website is down?', a: 'No! Use the free checker above — just type any URL and instantly see if it\'s up or down from 3 global locations. No account needed. Sign up only when you want 24/7 automated monitoring with email and WhatsApp alerts.' },
  { q: 'How fast will I get alerted when my site goes down?', a: 'We check your site every 1 minute on Pro plan. You receive a WhatsApp and email alert within 60 seconds of your site going down.' },
  { q: 'How do WhatsApp alerts work?', a: 'After signing up for Pro, add your WhatsApp number in settings. We send a verification message, and once confirmed, you start receiving instant alerts on WhatsApp whenever your site goes down or comes back up.' },
  { q: 'What does the free plan include?', a: 'The free plan monitors 1 website every 5 minutes and sends email alerts only. No credit card required to start — ever.' },
  { q: 'Can I monitor multiple websites?', a: 'Yes! Pro plan supports up to 10 websites, and Agency plan supports up to 50 websites from one dashboard. Each gets its own monitoring, alerts, and public status page.' },
  { q: 'What is a public status page?', a: 'A public status page is a URL you can share with clients (e.g. linkpulse.app/status/your-company) showing real-time uptime. Builds trust with customers by being transparent about your service availability.' },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section style={{ background: '#F8FAFF', padding: '88px 24px', borderTop: '1px solid #F1F5F9' }}>
      <div style={{ maxWidth: '680px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '52px' }}>
          <div style={{ display: 'inline-block', background: '#FFFBEB', border: '1px solid #FDE68A', borderRadius: '20px', padding: '5px 14px', fontSize: '12px', fontWeight: '600', color: '#D97706', marginBottom: '16px' }}>FAQ</div>
          <h2 style={{ fontSize: 'clamp(28px,4vw,38px)', fontWeight: '800', color: '#0F172A', letterSpacing: '-0.5px', marginBottom: '12px' }}>
            Frequently asked <span className="gradient-text">questions</span>
          </h2>
        </div>

        {faqs.map((faq, i) => (
          <div key={i} onClick={() => setOpen(open === i ? null : i)}
            style={{
              background: '#FFFFFF', borderRadius: '14px', padding: '20px 24px', marginBottom: '10px',
              cursor: 'pointer', transition: 'all 0.2s',
              border: open === i ? '1.5px solid #A5B4FC' : '1px solid #E8EEF8',
              boxShadow: open === i ? '0 4px 20px rgba(99,102,241,0.1)' : '0 2px 8px rgba(0,0,0,0.03)',
            }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
              <span style={{ fontSize: '15px', fontWeight: '600', color: '#1E293B', lineHeight: '1.4' }}>{faq.q}</span>
              <span style={{ color: '#6366F1', fontSize: '20px', flexShrink: 0, fontWeight: '300', transform: open === i ? 'rotate(45deg)' : 'rotate(0)', transition: 'transform 0.3s ease', lineHeight: 1 }}>+</span>
            </div>
            {open === i && (
              <p style={{ fontSize: '14px', color: '#64748B', lineHeight: '1.7', margin: '14px 0 0' }}>{faq.a}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
