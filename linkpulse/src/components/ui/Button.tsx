'use client'
import { ButtonHTMLAttributes, forwardRef } from 'react'
import Spinner from './Spinner'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(({ variant = 'primary', size = 'md', loading, children, disabled, style, ...props }, ref) => {
  const sizes: Record<string, object> = {
    sm: { padding: '7px 14px', fontSize: '13px', borderRadius: '8px' },
    md: { padding: '10px 18px', fontSize: '14px', borderRadius: '10px' },
    lg: { padding: '13px 24px', fontSize: '15px', borderRadius: '12px' },
  }
  const variants: Record<string, object> = {
    primary: { background: 'linear-gradient(135deg,#3B82F6,#6366F1)', color: 'white', border: 'none' },
    secondary: { background: '#F8FAFF', color: '#475569', border: '1.5px solid #E2E8F0' },
    ghost: { background: 'transparent', color: '#64748B', border: 'none' },
    danger: { background: '#FEF2F2', color: '#DC2626', border: '1px solid #FECACA' },
  }
  return (
    <button ref={ref} disabled={disabled || loading}
      style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '6px', fontWeight: '600', cursor: disabled || loading ? 'not-allowed' : 'pointer', opacity: disabled || loading ? 0.6 : 1, transition: 'all 0.2s', ...sizes[size], ...variants[variant], ...style }}
      {...props}>
      {loading && <Spinner size="sm" />}
      {children}
    </button>
  )
})
Button.displayName = 'Button'
export default Button
