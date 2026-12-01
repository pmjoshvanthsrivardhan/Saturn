'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email.trim()) setSent(true)
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-8 text-white">
        <h1 className="font-heading font-bold text-2xl mb-2">Reset Password</h1>
        <p className="text-gray-400 text-sm mb-6">
          Enter your SATURN account email and our support team will send reset instructions.
        </p>
        {sent ? (
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-sm mb-6">
            If an account exists for <strong>{email}</strong>, password reset instructions have been queued. Contact{' '}
            <a href="mailto:hello@saturn.digital" className="underline">hello@saturn.digital</a> for immediate assistance.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm outline-none focus:border-violet-500"
            />
            <button
              type="submit"
              className="w-full py-3 rounded-xl font-semibold text-sm bg-gradient-to-r from-violet-600 to-indigo-600 text-white"
            >
              Request Password Reset
            </button>
          </form>
        )}
        <p className="text-center mt-6 text-sm text-gray-500">
          <Link href="/login" className="text-violet-400 hover:underline">
            ← Back to Sign In
          </Link>
        </p>
      </div>
    </div>
  )
}
