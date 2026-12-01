'use client'

import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'

const ROLE_OPTIONS = [
  { value: 'CUSTOMER', label: 'Customer' },
  { value: 'RESTAURANT_OWNER', label: 'Restaurant Owner' },
  { value: 'RETAIL_OWNER', label: 'Retail Store Owner' },
  { value: 'BUSINESS_CLIENT', label: 'Business Client' },
]

export default function RegisterPage() {
  const router = useRouter()
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'CUSTOMER',
  })
  const [agreed, setAgreed] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.')
      return
    }
    if (!agreed) {
      setError('You must agree to the terms and conditions.')
      return
    }

    setLoading(true)
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password,
          role: form.role,
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        const detailMsg = data.details
          ? Object.values(data.details as Record<string, string[]>).flat()[0]
          : null
        setError(detailMsg || data.error || 'Registration failed. Please try again.')
        return
      }

      // Auto sign-in after register
      const result = await signIn('credentials', {
        email: form.email,
        password: form.password,
        redirect: false,
      })

      if (result?.error) {
        router.push('/login?registered=1')
      } else {
        const dest = form.role === 'RESTAURANT_OWNER' ? '/restaurants/dashboard' : '/dashboard'
        router.push(dest)
        router.refresh()
      }
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <style>{`
        .stars-bg {
          position: fixed;
          inset: 0;
          background: radial-gradient(ellipse at top, #0d1b2a 0%, #000000 70%);
          z-index: 0;
          overflow: hidden;
        }
        .stars-bg::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image:
            radial-gradient(1px 1px at 20% 30%, rgba(255,255,255,0.6) 0%, transparent 100%),
            radial-gradient(1px 1px at 60% 20%, rgba(255,255,255,0.4) 0%, transparent 100%),
            radial-gradient(1px 1px at 80% 50%, rgba(255,255,255,0.5) 0%, transparent 100%),
            radial-gradient(1px 1px at 10% 80%, rgba(255,255,255,0.3) 0%, transparent 100%),
            radial-gradient(1px 1px at 50% 60%, rgba(255,255,255,0.4) 0%, transparent 100%),
            radial-gradient(1px 1px at 90% 10%, rgba(255,255,255,0.6) 0%, transparent 100%),
            radial-gradient(1px 1px at 35% 90%, rgba(255,255,255,0.3) 0%, transparent 100%),
            radial-gradient(1px 1px at 70% 70%, rgba(255,255,255,0.5) 0%, transparent 100%),
            radial-gradient(2px 2px at 15% 15%, rgba(200,200,255,0.4) 0%, transparent 100%),
            radial-gradient(2px 2px at 85% 85%, rgba(200,200,255,0.3) 0%, transparent 100%),
            radial-gradient(1px 1px at 45% 40%, rgba(255,255,255,0.5) 0%, transparent 100%),
            radial-gradient(1px 1px at 25% 65%, rgba(255,255,255,0.4) 0%, transparent 100%);
        }
        .stars-bg::after {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse at 50% 50%, rgba(99,102,241,0.08) 0%, transparent 60%);
        }
        .glass-card {
          background: rgba(255, 255, 255, 0.04);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 24px;
          box-shadow:
            0 0 0 1px rgba(99,102,241,0.1),
            0 25px 50px rgba(0,0,0,0.5),
            inset 0 1px 0 rgba(255,255,255,0.08);
        }
        .saturn-input {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 12px;
          color: #fff;
          padding: 12px 16px;
          width: 100%;
          font-size: 15px;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
          box-sizing: border-box;
        }
        .saturn-input:focus {
          border-color: rgba(99,102,241,0.6);
          box-shadow: 0 0 0 3px rgba(99,102,241,0.15);
        }
        .saturn-input::placeholder { color: rgba(255,255,255,0.3); }
        .saturn-select {
          appearance: none;
          background: rgba(255,255,255,0.05) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23ffffff66' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E") no-repeat right 14px center;
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 12px;
          color: #fff;
          padding: 12px 40px 12px 16px;
          width: 100%;
          font-size: 15px;
          outline: none;
          cursor: pointer;
          transition: border-color 0.2s;
          box-sizing: border-box;
        }
        .saturn-select:focus { border-color: rgba(99,102,241,0.6); }
        .saturn-select option { background: #0d1b2a; }
        .saturn-btn {
          width: 100%;
          padding: 13px;
          border-radius: 12px;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          border: none;
          background: linear-gradient(135deg, #6366f1, #8b5cf6);
          color: #fff;
          letter-spacing: 0.3px;
          transition: opacity 0.2s, transform 0.1s;
        }
        .saturn-btn:hover:not(:disabled) { opacity: 0.9; transform: translateY(-1px); }
        .saturn-btn:disabled { opacity: 0.5; cursor: not-allowed; }
      `}</style>

      <div className="stars-bg" />

      <div style={{ position: 'relative', zIndex: 1, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          style={{ width: '100%', maxWidth: '440px' }}
        >
          <div className="glass-card" style={{ padding: '40px 36px' }}>
            {/* Logo */}
            <div style={{ textAlign: 'center', marginBottom: '28px' }}>
              <div style={{
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                width: 56, height: 56, borderRadius: '16px',
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                marginBottom: '16px',
              }}>
                <span style={{ color: '#fff', fontWeight: 800, fontSize: 22, letterSpacing: 1 }}>S</span>
              </div>
              <h1 style={{ color: '#fff', fontSize: 22, fontWeight: 700, margin: 0 }}>Join the SATURN Universe</h1>
              <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 14, marginTop: 6 }}>Create your account and get started</p>
            </div>

            {/* Error */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.3)',
                  borderRadius: 10, padding: '10px 14px', marginBottom: 20,
                  color: '#fca5a5', fontSize: 14,
                }}
              >
                {error}
              </motion.div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div>
                <label style={{ display: 'block', color: 'rgba(255,255,255,0.6)', fontSize: 13, marginBottom: 6 }}>Full Name</label>
                <input
                  type="text"
                  name="name"
                  className="saturn-input"
                  placeholder="John Doe"
                  value={form.name}
                  onChange={handleChange}
                  required
                  autoComplete="name"
                />
              </div>

              <div>
                <label style={{ display: 'block', color: 'rgba(255,255,255,0.6)', fontSize: 13, marginBottom: 6 }}>Email</label>
                <input
                  type="email"
                  name="email"
                  className="saturn-input"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                  autoComplete="email"
                />
              </div>

              <div>
                <label style={{ display: 'block', color: 'rgba(255,255,255,0.6)', fontSize: 13, marginBottom: 6 }}>Password</label>
                <input
                  type="password"
                  name="password"
                  className="saturn-input"
                  placeholder="Min. 8 characters"
                  value={form.password}
                  onChange={handleChange}
                  required
                  minLength={8}
                  autoComplete="new-password"
                />
              </div>

              <div>
                <label style={{ display: 'block', color: 'rgba(255,255,255,0.6)', fontSize: 13, marginBottom: 6 }}>Confirm Password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  className="saturn-input"
                  placeholder="Repeat your password"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  required
                  autoComplete="new-password"
                />
              </div>

              <div>
                <label style={{ display: 'block', color: 'rgba(255,255,255,0.6)', fontSize: 13, marginBottom: 6 }}>I am a...</label>
                <select
                  name="role"
                  className="saturn-select"
                  value={form.role}
                  onChange={handleChange}
                >
                  {ROLE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>

              {/* Terms */}
              <label style={{ display: 'flex', alignItems: 'flex-start', gap: 10, cursor: 'pointer', color: 'rgba(255,255,255,0.45)', fontSize: 13, marginTop: 2 }}>
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  style={{ accentColor: '#6366f1', marginTop: 2, flexShrink: 0 }}
                />
                I agree to the{' '}
                <Link href="/terms" style={{ color: '#a5b4fc', textDecoration: 'none' }}>Terms of Service</Link>
                {' '}and{' '}
                <Link href="/privacy" style={{ color: '#a5b4fc', textDecoration: 'none' }}>Privacy Policy</Link>
              </label>

              <button type="submit" className="saturn-btn" disabled={loading} style={{ marginTop: 4 }}>
                {loading ? 'Creating Account...' : 'Create Account'}
              </button>
            </form>

            {/* Footer link */}
            <p style={{ textAlign: 'center', marginTop: 24, color: 'rgba(255,255,255,0.4)', fontSize: 14 }}>
              Already have an account?{' '}
              <Link href="/login" style={{ color: '#a5b4fc', textDecoration: 'none', fontWeight: 500 }}>
                Sign In
              </Link>
            </p>
          </div>

          <p style={{ textAlign: 'center', marginTop: 20, color: 'rgba(255,255,255,0.2)', fontSize: 12, letterSpacing: '0.5px' }}>
            SATURN · Vision Beyond Your Imagination
          </p>
        </motion.div>
      </div>
    </>
  )
}
