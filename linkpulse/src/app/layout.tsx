import type { Metadata } from 'next'
import { Toaster } from 'react-hot-toast'
import Header from '@/components/Header'
import './globals.css'

export const metadata: Metadata = {
  title: 'LinkPulse — Website Uptime Monitoring',
  description: 'Get instant WhatsApp and email alerts when your website goes down.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ background: '#F8FAFF', margin: 0 }}>
        <Header />
        <main>{children}</main>
        <Toaster position="top-right" toastOptions={{
          duration: 4000,
          style: {
            borderRadius: '12px',
            background: '#FFFFFF',
            color: '#1E293B',
            border: '1px solid #E2E8F0',
            boxShadow: '0 8px 32px rgba(99,102,241,0.12)',
            fontSize: '14px',
          },
        }} />
      </body>
    </html>
  )
}
