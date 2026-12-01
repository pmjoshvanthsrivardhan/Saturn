'use client'

import { useSession, signOut } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import {
  LayoutDashboard, FolderOpen, Globe, Settings, CreditCard,
  HelpCircle, MessageSquare, LogOut, ChevronRight, Plus,
} from 'lucide-react'

export default function DashboardPage() {
  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (status === 'unauthenticated') router.push('/login')
  }, [status, router])

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!session) return null

  const user = session.user as { name?: string; email?: string; role?: string }

  const navItems = [
    { icon: LayoutDashboard, label: 'Overview', href: '/dashboard', active: true },
    { icon: FolderOpen, label: 'My Projects', href: '/dashboard/projects' },
    { icon: Globe, label: 'My Businesses', href: '/dashboard/businesses' },
    { icon: CreditCard, label: 'Billing', href: '/dashboard/billing' },
    { icon: Settings, label: 'Settings', href: '/dashboard/settings' },
    { icon: HelpCircle, label: 'Support', href: '/dashboard/support' },
  ]

  return (
    <div className="min-h-screen bg-[#030308] flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-black border-r border-white/5 p-6 fixed top-0 left-0 h-full z-40">
        <Link href="/" className="flex items-center gap-2 mb-10">
          <span className="text-2xl">♄</span>
          <span className="font-heading font-extrabold text-lg tracking-widest bg-gradient-to-r from-white to-violet-300 bg-clip-text text-transparent">
            SATURN
          </span>
        </Link>

        {/* User */}
        <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/5 mb-6">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-600 to-blue-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
            {user.name?.[0]?.toUpperCase() || 'U'}
          </div>
          <div className="min-w-0">
            <div className="text-white text-sm font-semibold truncate">{user.name || 'User'}</div>
            <div className="text-gray-500 text-xs truncate">{user.email}</div>
          </div>
        </div>

        <nav className="flex-1 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  item.active
                    ? 'bg-violet-500/10 text-violet-300 border border-violet-500/20'
                    : 'text-gray-500 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </Link>
            )
          })}
        </nav>

        <button
          onClick={() => signOut({ callbackUrl: '/' })}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-500 hover:text-red-400 hover:bg-red-500/5 transition-all duration-200 mt-4"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>
      </aside>

      {/* Main */}
      <main className="flex-1 lg:pl-64 p-6 lg:p-10">
        {/* Header */}
        <div className="mb-10">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <p className="text-gray-500 text-sm mb-1">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
            <h1 className="font-heading font-extrabold text-white text-3xl">
              Welcome back, {user.name?.split(' ')[0] || 'Explorer'} 👋
            </h1>
          </motion.div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
          {[
            { label: 'Active Projects', value: '0', hint: 'Start your first project' },
            { label: 'Digital Businesses', value: '0', hint: 'No businesses yet' },
            { label: 'Subscription', value: 'Free', hint: 'Upgrade for more features' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl border border-white/5 bg-white/[0.02] p-6"
            >
              <div className="text-gray-500 text-xs uppercase tracking-wider mb-2">{stat.label}</div>
              <div className="font-heading font-extrabold text-3xl text-white mb-1">{stat.value}</div>
              <div className="text-gray-600 text-xs">{stat.hint}</div>
            </motion.div>
          ))}
        </div>

        {/* Start Project CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="rounded-3xl border border-violet-500/20 bg-gradient-to-br from-violet-950/40 to-blue-950/20 p-8 mb-8"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h2 className="font-heading font-bold text-white text-xl mb-2">Start Your Digital Journey</h2>
              <p className="text-gray-400 text-sm leading-relaxed max-w-lg">
                Ready to take your business online? Tell us about your project and SATURN will build your digital universe.
              </p>
            </div>
            <Link
              href="/contact"
              className="flex-shrink-0 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 text-white font-semibold text-sm hover:scale-105 transition-all duration-300 shadow-xl shadow-violet-500/30"
            >
              <Plus className="w-4 h-4" />
              New Project
            </Link>
          </div>
        </motion.div>

        {/* Quick Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { label: 'SATURN Web', desc: 'Request a website', href: '/contact?service=web', icon: Globe },
            { label: 'SATURN Restaurants', desc: 'Set up QR menu', href: '/contact?service=restaurants', icon: MessageSquare },
            { label: 'SATURN AI', desc: 'Get help choosing', href: '/ai', icon: MessageSquare },
          ].map((item, i) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
              >
                <Link href={item.href} className="group flex items-center justify-between p-5 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/10 transition-all duration-300">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center">
                      <Icon className="w-4 h-4 text-violet-400" />
                    </div>
                    <div>
                      <div className="text-white text-sm font-semibold">{item.label}</div>
                      <div className="text-gray-500 text-xs">{item.desc}</div>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-gray-400 transition-colors" />
                </Link>
              </motion.div>
            )
          })}
        </div>
      </main>
    </div>
  )
}
