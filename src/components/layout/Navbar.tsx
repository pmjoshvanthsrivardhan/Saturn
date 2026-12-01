'use client'

import { AnimatePresence, motion } from 'framer-motion'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useSession, signOut } from 'next-auth/react'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Solutions', href: '/solutions' },
  { label: 'Industries', href: '/industries' },
  { label: 'AI Assistant', href: '/ai' },
  { label: 'Contact', href: '/contact' },
]

// Cinematic Saturn ring logo mark
function SaturnMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
      {/* Planet sphere */}
      <circle cx="14" cy="12" r="8"
        fill="url(#navPlanetGrad)"
      />
      {/* Ring ellipse */}
      <ellipse cx="14" cy="12" rx="13" ry="4.5"
        fill="none" stroke="url(#navRingGrad)" strokeWidth="2.2"
      />
      <defs>
        <radialGradient id="navPlanetGrad" cx="62%" cy="30%" r="60%">
          <stop offset="0%" stopColor="#f5c97a" />
          <stop offset="40%" stopColor="#b8822a" />
          <stop offset="100%" stopColor="#1a1008" />
        </radialGradient>
        <linearGradient id="navRingGrad" x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="rgba(200,140,40,0)" />
          <stop offset="30%" stopColor="rgba(255,185,70,0.9)" />
          <stop offset="70%" stopColor="rgba(255,185,70,0.9)" />
          <stop offset="100%" stopColor="rgba(200,140,40,0)" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export default function Navbar() {
  const pathname = usePathname()
  const { data: session } = useSession()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const userRole = (session?.user as { role?: string } | undefined)?.role
  const dashboardHref =
    userRole === 'SUPER_ADMIN'
      ? '/admin'
      : userRole === 'RESTAURANT_OWNER'
        ? '/restaurants/dashboard'
        : '/dashboard'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMobileOpen(false) }, [pathname])

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled
          ? 'rgba(0,0,0,0.75)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.05)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex h-16 items-center justify-between">

          {/* ── LEFT: Logo ── */}
          <Link href="/" className="flex items-center gap-2.5 group flex-shrink-0">
            <SaturnMark size={30} />
            <span
              className="text-lg font-bold tracking-[0.25em] text-white group-hover:opacity-80 transition-opacity"
              style={{ fontFamily: '"Space Grotesk", sans-serif' }}
            >
              SATURN
            </span>
          </Link>

          {/* ── CENTER: Nav links (desktop) ── */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const active = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-3 py-1.5 text-sm rounded-lg transition-all duration-200"
                  style={{
                    color: active ? '#ffffff' : 'rgba(255,255,255,0.5)',
                    background: active ? 'rgba(255,255,255,0.07)' : 'transparent',
                  }}
                  onMouseEnter={e => { if (!active) (e.target as HTMLElement).style.color = '#fff' }}
                  onMouseLeave={e => { if (!active) (e.target as HTMLElement).style.color = 'rgba(255,255,255,0.5)' }}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>

          {/* ── RIGHT: Login + Get Started / Dashboard ── */}
          <div className="hidden md:flex items-center gap-3">
            {session ? (
              <>
                <Link
                  href={dashboardHref}
                  className="text-sm font-semibold text-white px-5 py-2 rounded-full transition-all duration-300 hover:scale-105"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255,165,40,0.25) 0%, rgba(100,70,20,0.25) 100%)',
                    border: '1px solid rgba(255,180,60,0.35)',
                    boxShadow: '0 0 20px rgba(255,160,40,0.1)',
                  }}
                >
                  {userRole === 'SUPER_ADMIN' ? 'Admin Panel' : 'Dashboard'}
                </Link>
                <button
                  onClick={() => signOut({ callbackUrl: '/' })}
                  className="text-sm text-white/60 hover:text-white transition-colors duration-200 px-3 py-1.5"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-sm text-white/70 hover:text-white transition-colors duration-200 px-3 py-1.5"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="text-sm font-semibold text-white px-5 py-2 rounded-full transition-all duration-300 hover:scale-105"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255,165,40,0.25) 0%, rgba(100,70,20,0.25) 100%)',
                    border: '1px solid rgba(255,180,60,0.35)',
                    boxShadow: '0 0 20px rgba(255,160,40,0.1)',
                  }}
                >
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-lg text-white/60 hover:text-white transition-colors"
            onClick={() => setMobileOpen(v => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden"
            style={{ background: 'rgba(0,0,0,0.92)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}
          >
            <nav className="flex flex-col px-5 py-4 gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-3 py-2.5 text-sm rounded-lg transition-colors"
                  style={{ color: pathname === link.href ? '#fff' : 'rgba(255,255,255,0.5)' }}
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex gap-3 mt-3 pt-3" style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
                {session ? (
                  <>
                    <Link href={dashboardHref} className="flex-1 text-center py-2.5 rounded-full text-sm text-white font-semibold"
                      style={{ background: 'linear-gradient(135deg, rgba(255,165,40,0.3), rgba(100,70,20,0.3))', border: '1px solid rgba(255,180,60,0.35)' }}>
                      {userRole === 'SUPER_ADMIN' ? 'Admin Panel' : 'Dashboard'}
                    </Link>
                    <button
                      onClick={() => signOut({ callbackUrl: '/' })}
                      className="flex-1 text-center py-2.5 rounded-full text-sm text-white/60 border border-white/10"
                    >
                      Sign Out
                    </button>
                  </>
                ) : (
                  <>
                    <Link href="/login" className="flex-1 text-center py-2.5 rounded-full text-sm text-white/60 border border-white/10">Login</Link>
                    <Link href="/register" className="flex-1 text-center py-2.5 rounded-full text-sm text-white font-semibold"
                      style={{ background: 'linear-gradient(135deg, rgba(255,165,40,0.3), rgba(100,70,20,0.3))', border: '1px solid rgba(255,180,60,0.35)' }}>
                      Get Started
                    </Link>
                  </>
                )}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
