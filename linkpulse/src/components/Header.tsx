'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { User } from '@supabase/supabase-js'

export default function Header() {
  const pathname = usePathname()
  const [user, setUser] = useState<User | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(({ data }) => setUser(data.user))
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user ?? null)
    })
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => { subscription.unsubscribe(); window.removeEventListener('scroll', onScroll) }
  }, [])

  if (pathname === '/auth/login') return null

  const handleSignOut = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    window.location.href = '/'
  }

  const navLinks = user
    ? [{ href: '/dashboard', label: 'Dashboard' }, { href: '/pricing', label: 'Pricing' }]
    : [{ href: '/pricing', label: 'Pricing' }, { href: '/auth/login', label: 'Sign In' }]

  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 40,
      background: scrolled ? 'rgba(255,255,255,0.95)' : 'rgba(248,250,255,0.9)',
      backdropFilter: 'blur(12px)',
      borderBottom: scrolled ? '1px solid #E8EEF8' : '1px solid transparent',
      transition: 'all 0.3s ease',
      boxShadow: scrolled ? '0 2px 20px rgba(99,102,241,0.08)' : 'none',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', height: '64px' }}>

        {/* Logo */}
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
          <div style={{ width: '34px', height: '34px', borderRadius: '10px', background: 'linear-gradient(135deg,#3B82F6,#6366F1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', fontWeight: '800', color: 'white', boxShadow: '0 4px 12px rgba(99,102,241,0.3)' }}>LP</div>
          <span style={{ fontSize: '18px', fontWeight: '700', color: '#1E293B', letterSpacing: '-0.3px' }}>LinkPulse</span>
          <div style={{ position: 'relative', width: '8px', height: '8px' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10B981' }} />
            <div style={{ position: 'absolute', top: 0, left: 0, width: '8px', height: '8px', borderRadius: '50%', background: '#10B981', animation: 'ping-slow 2s ease-in-out infinite' }} />
          </div>
        </Link>

        {/* Desktop nav */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '4px' }} className="hidden md:flex">
          {navLinks.map(link => (
            <Link key={link.href} href={link.href} style={{
              padding: '8px 16px', borderRadius: '8px', fontSize: '14px', fontWeight: '500',
              textDecoration: 'none',
              color: pathname === link.href ? '#6366F1' : '#64748B',
              background: pathname === link.href ? 'rgba(99,102,241,0.08)' : 'transparent',
              transition: 'all 0.2s',
            }}>
              {link.label}
            </Link>
          ))}
          {user ? (
            <button onClick={handleSignOut} style={{ marginLeft: '8px', padding: '8px 18px', borderRadius: '8px', fontSize: '14px', fontWeight: '500', color: '#64748B', background: '#F1F5F9', border: '1px solid #E2E8F0', cursor: 'pointer', transition: 'all 0.2s' }}>
              Sign Out
            </button>
          ) : (
            <Link href="/auth/login" style={{ textDecoration: 'none', marginLeft: '8px' }}>
              <button className="btn-gradient" style={{ padding: '9px 20px', borderRadius: '9px', fontSize: '14px' }}>
                Start Free →
              </button>
            </Link>
          )}
        </nav>

        {/* Mobile toggle */}
        <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden"
          style={{ background: 'none', border: 'none', color: '#64748B', cursor: 'pointer', padding: '8px' }}>
          <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {mobileOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <div style={{ background: '#FFFFFF', borderTop: '1px solid #E8EEF8', padding: '16px 24px', boxShadow: '0 8px 24px rgba(0,0,0,0.06)' }}>
          {navLinks.map(link => (
            <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)}
              style={{ display: 'block', padding: '12px 0', fontSize: '15px', color: '#475569', textDecoration: 'none', borderBottom: '1px solid #F1F5F9' }}>
              {link.label}
            </Link>
          ))}
          {user
            ? <button onClick={handleSignOut} style={{ marginTop: '12px', width: '100%', padding: '12px', borderRadius: '8px', background: '#F1F5F9', border: '1px solid #E2E8F0', color: '#64748B', cursor: 'pointer', fontSize: '14px' }}>Sign Out</button>
            : <Link href="/auth/login" onClick={() => setMobileOpen(false)} style={{ textDecoration: 'none' }}>
              <button className="btn-gradient" style={{ marginTop: '12px', width: '100%', padding: '12px', borderRadius: '10px', fontSize: '14px' }}>Start Free →</button>
            </Link>}
        </div>
      )}
      <style>{`@keyframes ping-slow { 0%{transform:scale(1);opacity:.8;} 100%{transform:scale(2.5);opacity:0;} }`}</style>
    </header>
  )
}
