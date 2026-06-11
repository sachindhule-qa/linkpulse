import Link from 'next/link'

export default function Footer() {
  return (
    <footer style={{ background: '#FFFFFF', borderTop: '1px solid #E8EEF8', padding: '48px 24px' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '24px', marginBottom: '32px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '9px', background: 'linear-gradient(135deg,#3B82F6,#6366F1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: '800', color: 'white', boxShadow: '0 4px 10px rgba(99,102,241,0.25)' }}>LP</div>
              <span style={{ fontSize: '17px', fontWeight: '700', color: '#1E293B' }}>LinkPulse</span>
            </div>
            <p style={{ fontSize: '13px', color: '#94A3B8', maxWidth: '260px', lineHeight: '1.6', margin: 0 }}>Monitor your websites 24/7. Get instant WhatsApp alerts when they go down.</p>
          </div>
          <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
            <div>
              <div style={{ fontSize: '11px', fontWeight: '700', color: '#94A3B8', letterSpacing: '0.08em', marginBottom: '12px' }}>PRODUCT</div>
              {[['Pricing', '/pricing'], ['Dashboard', '/dashboard'], ['Sign In', '/auth/login']].map(([label, href]) => (
                <div key={href} style={{ marginBottom: '8px' }}>
                  <Link href={href} style={{ fontSize: '14px', color: '#64748B', textDecoration: 'none', fontWeight: '500', transition: 'color 0.2s' }}>{label}</Link>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div style={{ borderTop: '1px solid #F1F5F9', paddingTop: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <p style={{ fontSize: '13px', color: '#CBD5E1', margin: 0 }}>© 2024 LinkPulse. All rights reserved.</p>
          <p style={{ fontSize: '13px', color: '#CBD5E1', margin: 0 }}>Built with ❤️ for website owners worldwide</p>
        </div>
      </div>
    </footer>
  )
}
