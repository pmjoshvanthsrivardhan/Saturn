'use client'

import { AnimatePresence, motion } from 'framer-motion'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useSession, signOut } from 'next-auth/react'
import { Menu, X, ArrowRight } from 'lucide-react'
import SaturnLogo from '@/components/ui/SaturnLogo'

const navLinks = [
  { label: 'Solutions', href: '/solutions' },
  { label: 'Industries', href: '/industries' },
  { label: 'AI Assistant', href: '/ai' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const pathname = usePathname()
  const { data: session } = useSession()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  const role = (session?.user as { role?: string } | undefined)?.role
  const dashboardHref =
    role === 'SUPER_ADMIN' ? '/admin' : role === 'RESTAURANT_OWNER' ? '/restaurants/dashboard' : '/dashboard'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => setOpen(false), [pathname])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? 'border-b border-white/10 bg-black/70 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between">
        <Link href="/" aria-label="SATURN home" className="shrink-0 transition-opacity hover:opacity-90">
          <SaturnLogo size="sm" className="h-12 w-28" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => {
            const active = pathname === l.href
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? 'page' : undefined}
                className={`relative whitespace-nowrap rounded-full px-4 py-2 text-sm transition-colors ${
                  active ? 'text-white' : 'text-white/60 hover:text-white'
                }`}
              >
                {l.label}
                {active && <span className="absolute inset-x-4 -bottom-0.5 h-px bg-gold" />}
              </Link>
            )
          })}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          {session ? (
            <>
              <button onClick={() => signOut({ callbackUrl: '/' })} className="whitespace-nowrap px-3 py-2 text-sm text-white/60 transition-colors hover:text-white">
                Sign out
              </button>
              <Link href={dashboardHref} className="btn-gold whitespace-nowrap !py-2.5">
                {role === 'SUPER_ADMIN' ? 'Admin panel' : 'Dashboard'}
              </Link>
            </>
          ) : (
            <>
              <Link href="/login" className="whitespace-nowrap px-3 py-2 text-sm text-white/60 transition-colors hover:text-white">
                Log in
              </Link>
              <Link href="/contact" className="btn-gold whitespace-nowrap !py-2.5">
                Start a project <ArrowRight className="h-4 w-4" />
              </Link>
            </>
          )}
        </div>

        <button
          className="rounded-lg p-2 text-white/70 hover:text-white lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden lg:hidden"
          >
            <div className="container-x flex flex-col gap-1 pb-5 pt-2">
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`rounded-lg px-3 py-3 text-base ${pathname === l.href ? 'bg-white/5 text-white' : 'text-white/60'}`}
                >
                  {l.label}
                </Link>
              ))}
              <div className="mt-3 flex gap-3 border-t border-white/10 pt-4">
                {session ? (
                  <>
                    <button onClick={() => signOut({ callbackUrl: '/' })} className="btn-outline flex-1">Sign out</button>
                    <Link href={dashboardHref} className="btn-gold flex-1">
                      {role === 'SUPER_ADMIN' ? 'Admin panel' : 'Dashboard'}
                    </Link>
                  </>
                ) : (
                  <>
                    <Link href="/login" className="btn-outline flex-1">Log in</Link>
                    <Link href="/contact" className="btn-gold flex-1">Start a project</Link>
                  </>
                )}
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
