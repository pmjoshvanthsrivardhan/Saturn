'use client'

import { useEffect, useState } from 'react'
import { useSession, signOut } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import SaturnLogo from '@/components/ui/SaturnLogo'
import {
  ShieldCheck,
  Users,
  UtensilsCrossed,
  Mail,
  FolderKanban,
  ExternalLink,
  LogOut,
  RefreshCw,
} from 'lucide-react'

interface AdminData {
  stats: {
    totalUsers: number
    totalRestaurants: number
    totalEnquiries: number
    totalProjects: number
  }
  users: Array<{
    id: string
    name: string | null
    email: string
    role: string
    createdAt: string
  }>
  restaurants: Array<{
    id: string
    name: string
    slug: string
    owner: { name: string | null; email: string }
    _count: { menuItems: number; menuCategories: number }
    createdAt: string
  }>
  enquiries: Array<{
    id: string
    fullName: string
    email: string
    phone: string | null
    businessName: string | null
    industry: string | null
    serviceType: string | null
    description: string | null
    createdAt: string
  }>
  projects: Array<{
    id: string
    fullName: string
    email: string
    businessName: string | null
    serviceType: string | null
    description: string | null
    status: string
    createdAt: string
  }>
}

export default function AdminDashboardPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [data, setData] = useState<AdminData | null>(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'restaurants' | 'enquiries' | 'projects'>('overview')

  const user = session?.user as { name?: string; email?: string; role?: string } | undefined

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login')
    } else if (status === 'authenticated') {
      if (user?.role !== 'SUPER_ADMIN') {
        router.push('/dashboard')
      } else {
        fetchOverview()
      }
    }
  }, [status, user?.role])

  async function fetchOverview() {
    setLoading(true)
    try {
      const res = await fetch('/api/admin/overview')
      if (res.ok) {
        setData(await res.json())
      }
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  async function updateProjectStatus(projectId: string, newStatus: string) {
    const res = await fetch('/api/admin/overview', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ projectId, status: newStatus }),
    })
    if (res.ok) {
      fetchOverview()
    }
  }

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen bg-[#030308] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!session || user?.role !== 'SUPER_ADMIN') return null

  const statCards = [
    { label: 'Total Users', value: data?.stats.totalUsers ?? 0, icon: Users, color: 'text-violet-400' },
    { label: 'Restaurants', value: data?.stats.totalRestaurants ?? 0, icon: UtensilsCrossed, color: 'text-amber-400' },
    { label: 'Enquiries', value: data?.stats.totalEnquiries ?? 0, icon: Mail, color: 'text-blue-400' },
    { label: 'Projects', value: data?.stats.totalProjects ?? 0, icon: FolderKanban, color: 'text-emerald-400' },
  ]

  return (
    <div className="min-h-screen bg-[#030308] text-white">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-white/5 bg-black/80 backdrop-blur-xl px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center">
            <SaturnLogo size="sm" className="w-24 h-11" />
          </Link>
          <div className="border-l border-white/10 pl-3">
            <div className="font-heading font-bold text-sm tracking-wide flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              SUPER ADMIN
            </div>
            <div className="text-xs text-gray-500">{user.email}</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={fetchOverview}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs border border-white/10 text-gray-300 hover:text-white hover:bg-white/5"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Refresh
          </button>
          <Link href="/" className="text-xs text-gray-400 hover:text-white px-3 py-1.5">
            View Site
          </Link>
          <button
            onClick={() => signOut({ callbackUrl: '/' })}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-red-300 border border-red-500/20 hover:bg-red-500/10"
          >
            <LogOut className="w-3.5 h-3.5" /> Sign Out
          </button>
        </div>
      </header>

      {/* Tabs */}
      <div className="border-b border-white/5 bg-black/40 px-6">
        <div className="max-w-7xl mx-auto flex gap-2 overflow-x-auto">
          {(['overview', 'users', 'restaurants', 'enquiries', 'projects'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-3.5 text-sm font-medium capitalize border-b-2 transition-colors ${
                activeTab === tab
                  ? 'border-violet-500 text-white'
                  : 'border-transparent text-gray-500 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((card) => {
            const Icon = card.icon
            return (
              <div key={card.label} className="rounded-2xl border border-white/5 bg-white/[0.02] p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs uppercase tracking-wider text-gray-500">{card.label}</span>
                  <Icon className={`w-4 h-4 ${card.color}`} />
                </div>
                <div className="font-heading font-extrabold text-3xl text-white">{card.value}</div>
              </div>
            )
          })}
        </div>

        {/* Users Table */}
        {(activeTab === 'overview' || activeTab === 'users') && (
          <section className="rounded-2xl border border-white/5 bg-white/[0.02] p-6">
            <h2 className="font-heading font-bold text-lg mb-4">Registered Users</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-white/5 text-gray-500 text-xs uppercase">
                    <th className="py-3 pr-4">Name</th>
                    <th className="py-3 pr-4">Email</th>
                    <th className="py-3 pr-4">Role</th>
                    <th className="py-3">Joined</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {data?.users.map((u) => (
                    <tr key={u.id}>
                      <td className="py-3 pr-4 font-medium text-white">{u.name || '—'}</td>
                      <td className="py-3 pr-4 text-gray-400">{u.email}</td>
                      <td className="py-3 pr-4">
                        <span className="text-xs px-2.5 py-1 rounded-full bg-violet-500/10 text-violet-300 border border-violet-500/20">
                          {u.role}
                        </span>
                      </td>
                      <td className="py-3 text-gray-500 text-xs">{new Date(u.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Restaurants */}
        {(activeTab === 'overview' || activeTab === 'restaurants') && (
          <section className="rounded-2xl border border-white/5 bg-white/[0.02] p-6">
            <h2 className="font-heading font-bold text-lg mb-4">SATURN Restaurants</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data?.restaurants.map((r) => (
                <div key={r.id} className="rounded-xl border border-white/5 bg-white/[0.02] p-4 flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-white">{r.name}</div>
                    <div className="text-xs text-gray-500">Owner: {r.owner.name || r.owner.email}</div>
                    <div className="text-xs text-gray-400 mt-1">
                      {r._count.menuCategories} categories · {r._count.menuItems} items
                    </div>
                  </div>
                  <Link
                    href={`/restaurants/${r.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg bg-violet-500/10 text-violet-300 border border-violet-500/20 hover:bg-violet-500/20"
                  >
                    QR Menu <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
              {data?.restaurants.length === 0 && (
                <p className="text-gray-500 text-sm">No restaurants created yet.</p>
              )}
            </div>
          </section>
        )}

        {/* Enquiries */}
        {(activeTab === 'overview' || activeTab === 'enquiries') && (
          <section className="rounded-2xl border border-white/5 bg-white/[0.02] p-6">
            <h2 className="font-heading font-bold text-lg mb-4">Customer Enquiries</h2>
            <div className="space-y-3">
              {data?.enquiries.map((e) => (
                <div key={e.id} className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div>
                      <span className="font-semibold text-white">{e.fullName}</span>
                      {e.businessName && <span className="text-gray-400 text-sm"> · {e.businessName}</span>}
                    </div>
                    <span className="text-xs px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/20 uppercase">
                      {e.serviceType || 'general'}
                    </span>
                  </div>
                  <div className="text-xs text-gray-500 mb-2">
                    {e.email} {e.phone ? `· ${e.phone}` : ''} {e.industry ? `· ${e.industry}` : ''}
                  </div>
                  {e.description && <p className="text-sm text-gray-300">{e.description}</p>}
                </div>
              ))}
              {data?.enquiries.length === 0 && (
                <p className="text-gray-500 text-sm">No enquiries yet.</p>
              )}
            </div>
          </section>
        )}

        {/* Projects */}
        {(activeTab === 'overview' || activeTab === 'projects') && (
          <section className="rounded-2xl border border-white/5 bg-white/[0.02] p-6">
            <h2 className="font-heading font-bold text-lg mb-4">Client Projects</h2>
            <div className="space-y-3">
              {data?.projects.map((p) => (
                <div key={p.id} className="rounded-xl border border-white/5 bg-white/[0.02] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="font-semibold text-white">{p.businessName || p.fullName}</div>
                    <div className="text-xs text-gray-500">{p.email} · {p.serviceType}</div>
                    {p.description && <p className="text-sm text-gray-400 mt-1">{p.description}</p>}
                  </div>
                  <select
                    value={p.status}
                    onChange={(e) => updateProjectStatus(p.id, e.target.value)}
                    className="px-3 py-2 rounded-lg bg-[#0d0d1a] border border-white/10 text-xs text-white"
                  >
                    <option value="PENDING">PENDING</option>
                    <option value="IN_REVIEW">IN_REVIEW</option>
                    <option value="IN_PROGRESS">IN_PROGRESS</option>
                    <option value="COMPLETED">COMPLETED</option>
                  </select>
                </div>
              ))}
              {data?.projects.length === 0 && (
                <p className="text-gray-500 text-sm">No projects yet.</p>
              )}
            </div>
          </section>
        )}
      </main>
    </div>
  )
}
