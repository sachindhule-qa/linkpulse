'use client'
import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import toast from 'react-hot-toast'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSignUp, setIsSignUp] = useState(false)
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [showPass, setShowPass] = useState(false)
  const [mounted, setMounted] = useState(false)
  const supabase = createClient()

  useEffect(() => { setTimeout(() => setMounted(true), 50) }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      if (isSignUp) {
        const { error } = await supabase.auth.signUp({
          email, password,
          options: { emailRedirectTo: `${window.location.origin}/auth/callback` }
        })
        if (error) throw error
        setSent(true)
        toast.success('Check your email!')
      } else {
        const { error, data } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw error
        const { count } = await supabase
          .from('monitors')
          .select('*', { count: 'exact', head: true })
          .eq('user_id', data.user.id)
        window.location.href = (count ?? 0) === 0 ? '/onboarding' : '/dashboard'
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Something went wrong')
    } finally { setLoading(false) }
  }

  const handleMagicLink = async () => {
    if (!email) { toast.error('Enter your email first'); return }
    setLoading(true)
    try {
      const { error } = await supabase.auth.signInWithOtp({
        email, options: { emailRedirectTo: `${window.location.origin}/auth/callback` }
      })
      if (error) throw error
      setSent(true)
      toast.success('Magic link sent!')
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed')
    } finally { setLoading(false) }
  }

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #EEF2FF 0%, #F8FAFF 50%, #F0FDF4 100%)', display: 'flex', overflow: 'hidden' }}>

      {/* LEFT PANEL */}
      <div className="hidden lg:flex" style={{ flex: '0 0 55%', position: 'relative', flexDirection: 'column', justifyContent: 'center', padding: '60px', overflow: 'hidden' }}>
        {/* Soft orbs */}
        <div className="orb-1" style={{ position: 'absolute', top: '10%', left: '15%', width: '450px', height: '450px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div className="orb-2" style={{ position: 'absolute', bottom: '15%', right: '5%', width: '380px', height: '380px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(59,130,246,0.1) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', top: '50%', left: '60%', width: '200px', height: '200px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(16,185,129,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />

        <div style={{ position: 'relative', zIndex: 1 }}>
          {/* Logo */}
          <div className="fade-up" style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '52px' }}>
            <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: 'linear-gradient(135deg,#3B82F6,#6366F1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', fontWeight: '800', color: 'white', boxShadow: '0 8px 20px rgba(99,102,241,0.3)' }}>LP</div>
            <span style={{ fontSize: '22px', fontWeight: '700', color: '#1E293B' }}>LinkPulse</span>
          </div>

          {/* Headline */}
          <div className="fade-up delay-100">
            <h1 style={{ fontSize: '48px', fontWeight: '800', lineHeight: '1.1', letterSpacing: '-2px', margin: '0 0 20px', color: '#0F172A' }}>
              Never miss a<br />
              <span className="gradient-text">downtime again.</span>
            </h1>
            <p style={{ fontSize: '18px', color: '#64748B', lineHeight: '1.6', marginBottom: '48px', maxWidth: '420px' }}>
              Monitor your websites 24/7. Get instant WhatsApp alerts within 60 seconds.
            </p>
          </div>

          {/* Feature cards */}
          {[
            { icon: '⚡', title: '60 Second Alerts', desc: 'Know before your customers do', color: '#FEF3C7', border: '#FDE68A' },
            { icon: '💬', title: 'WhatsApp Alerts', desc: 'Alerts on the app you already use', color: '#DCFCE7', border: '#BBF7D0' },
            { icon: '📊', title: '99.9% Uptime Tracking', desc: 'Trusted by 500+ businesses', color: '#EEF2FF', border: '#C7D2FE' },
          ].map((f, i) => (
            <div key={i} className={`slide-right delay-${(i + 2) * 100}`}
              style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '14px 18px', borderRadius: '14px', marginBottom: '10px', background: '#FFFFFF', border: `1px solid ${f.border}`, boxShadow: '0 2px 12px rgba(0,0,0,0.04)', transition: 'all 0.2s' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: f.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', flexShrink: 0 }}>{f.icon}</div>
              <div>
                <div style={{ fontSize: '14px', fontWeight: '600', color: '#1E293B' }}>{f.title}</div>
                <div style={{ fontSize: '13px', color: '#94A3B8' }}>{f.desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Floating WhatsApp notification */}
        <div className="notification-slide float-anim" style={{ position: 'absolute', bottom: '60px', right: '40px', background: '#FFFFFF', border: '1px solid #E8EEF8', borderRadius: '18px', padding: '16px 20px', width: '270px', boxShadow: '0 20px 60px rgba(99,102,241,0.15)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
            <div style={{ width: '34px', height: '34px', borderRadius: '9px', background: '#25D366', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px' }}>💬</div>
            <div>
              <div style={{ fontSize: '12px', fontWeight: '700', color: '#1E293B' }}>LinkPulse Alert</div>
              <div style={{ fontSize: '11px', color: '#94A3B8' }}>just now</div>
            </div>
            <div style={{ marginLeft: 'auto', width: '8px', height: '8px', borderRadius: '50%', background: '#EF4444', boxShadow: '0 0 8px rgba(239,68,68,0.5)' }} />
          </div>
          <div style={{ fontSize: '13px', color: '#374151', lineHeight: '1.5' }}>
            🔴 <strong>yoursite.com</strong> is DOWN<br />
            <span style={{ color: '#94A3B8', fontSize: '12px' }}>Detected at 2:34 PM</span>
          </div>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div style={{ flex: '1', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 32px', background: '#FFFFFF', borderLeft: '1px solid #E8EEF8', boxShadow: '-20px 0 60px rgba(99,102,241,0.05)' }}>
        <div style={{ width: '100%', maxWidth: '380px' }}>

          {/* Mobile logo */}
          <div className="lg:hidden fade-up" style={{ textAlign: 'center', marginBottom: '32px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '9px', background: 'linear-gradient(135deg,#3B82F6,#6366F1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: '800', color: 'white' }}>LP</div>
              <span style={{ fontSize: '18px', fontWeight: '700', color: '#1E293B' }}>LinkPulse</span>
            </div>
          </div>

          {sent ? (
            <div className="fade-up" style={{ background: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: '16px', padding: '40px', textAlign: 'center' }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>📧</div>
              <h2 style={{ fontSize: '20px', fontWeight: '700', color: '#1E293B', marginBottom: '8px' }}>Check your email</h2>
              <p style={{ fontSize: '14px', color: '#64748B', marginBottom: '24px' }}>
                We sent a link to <strong style={{ color: '#6366F1' }}>{email}</strong>
              </p>
              <button onClick={() => setSent(false)} style={{ background: 'none', border: 'none', color: '#6366F1', fontSize: '14px', cursor: 'pointer', fontWeight: '500' }}>
                ← Use a different email
              </button>
            </div>
          ) : (
            <div className={mounted ? 'fade-up' : ''}>
              <h2 style={{ fontSize: '26px', fontWeight: '800', color: '#0F172A', marginBottom: '6px', letterSpacing: '-0.5px' }}>
                {isSignUp ? 'Create account' : 'Welcome back'}
              </h2>
              <p style={{ fontSize: '14px', color: '#94A3B8', marginBottom: '32px' }}>
                {isSignUp ? 'Start monitoring for free — no card needed' : 'Sign in to your dashboard'}
              </p>

              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#374151', marginBottom: '6px' }}>Email address</label>
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                    placeholder="you@example.com" required className="input-style" />
                </div>

                <div style={{ marginBottom: '24px', position: 'relative' }}>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#374151', marginBottom: '6px' }}>Password</label>
                  <input type={showPass ? 'text' : 'password'} value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="••••••••" required minLength={6}
                    className="input-style" style={{ paddingRight: '44px' }} />
                  <button type="button" onClick={() => setShowPass(!showPass)}
                    style={{ position: 'absolute', right: '14px', top: '36px', background: 'none', border: 'none', color: '#94A3B8', cursor: 'pointer', fontSize: '16px' }}>
                    {showPass ? '🙈' : '👁️'}
                  </button>
                </div>

                <button type="submit" disabled={loading} className="btn-gradient"
                  style={{ width: '100%', padding: '14px', borderRadius: '11px', fontSize: '15px', marginBottom: '12px', opacity: loading ? 0.7 : 1 }}>
                  {loading
                    ? <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                      <span style={{ width: '15px', height: '15px', border: '2px solid rgba(255,255,255,0.4)', borderTopColor: 'white', borderRadius: '50%', display: 'inline-block', animation: 'spin 1s linear infinite' }} />
                      Please wait...
                    </span>
                    : isSignUp ? 'Create Account →' : 'Sign In →'}
                </button>

                {!isSignUp && (
                  <button type="button" onClick={handleMagicLink} disabled={loading}
                    style={{ width: '100%', padding: '13px', borderRadius: '11px', background: '#F8FAFF', border: '1.5px solid #E2E8F0', color: '#64748B', fontSize: '14px', cursor: 'pointer', marginBottom: '24px', transition: 'all 0.2s', fontWeight: '500' }}>
                    ✉️ Send magic link instead
                  </button>
                )}
              </form>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                <div style={{ flex: 1, height: '1px', background: '#F1F5F9' }} />
                <span style={{ fontSize: '12px', color: '#CBD5E1' }}>or</span>
                <div style={{ flex: 1, height: '1px', background: '#F1F5F9' }} />
              </div>

              <div style={{ textAlign: 'center' }}>
                <span style={{ fontSize: '13px', color: '#94A3B8' }}>
                  {isSignUp ? 'Already have an account? ' : "Don't have an account? "}
                </span>
                <button onClick={() => { setIsSignUp(!isSignUp); setPassword('') }}
                  style={{ background: 'none', border: 'none', color: '#6366F1', fontSize: '13px', cursor: 'pointer', fontWeight: '600' }}>
                  {isSignUp ? 'Sign in' : 'Sign up free'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}
