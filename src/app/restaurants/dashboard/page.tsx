'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { QRCodeSVG } from 'qrcode.react'
import {
  PlusCircle, Edit2, Trash2, Download, QrCode,
  ToggleLeft, ToggleRight, Clock, ChevronRight,
  UtensilsCrossed, AlertCircle,
} from 'lucide-react'

type MenuItem = {
  id: string
  name: string
  description: string
  price: number
  image: string | null
  isVeg: boolean
  isAvailable: boolean
  isTodaySpecial: boolean
  isSoldOut: boolean
  categoryId: string | null
  categoryName?: string
}

type Category = { id: string; name: string; sortOrder: number }

type Restaurant = {
  id: string
  name: string
  slug: string
  description: string | null
  logo: string | null
  phone: string | null
  lastAvailabilityUpdate?: string | null
}

const tabs = ['Overview', 'Menu Items', 'Categories', 'Availability', 'QR Code', 'Settings']

export default function RestaurantDashboard() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState('Overview')
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null)
  const [menuItems, setMenuItems] = useState<MenuItem[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [showAddItem, setShowAddItem] = useState(false)
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null)
  const [form, setForm] = useState({
    name: '', description: '', price: '', categoryId: '',
    isVeg: false, isTodaySpecial: false, image: '',
  })

  useEffect(() => {
    if (status === 'unauthenticated') router.push('/login')
    if (status === 'authenticated') fetchData()
  }, [status])

  async function fetchData() {
    try {
      const r = await fetch('/api/restaurants/my')
      if (!r.ok) return setLoading(false)
      const data = await r.json()
      if (data.restaurant) {
        setRestaurant(data.restaurant)
        setMenuItems(data.menuItems || [])
        setCategories(data.categories || [])
      }
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  async function saveItem() {
    const method = editingItem ? 'PUT' : 'POST'
    const url = editingItem
      ? `/api/restaurants/${restaurant!.id}/menu-items`
      : `/api/restaurants/${restaurant!.id}/menu-items`
    const body = { ...form, price: parseFloat(form.price) || 0, id: editingItem?.id }
    const r = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    if (r.ok) { fetchData(); setShowAddItem(false); setEditingItem(null); setForm({ name:'',description:'',price:'',categoryId:'',isVeg:false,isTodaySpecial:false,image:'' }) }
  }

  async function deleteItem(id: string) {
    if (!confirm('Delete this item?')) return
    await fetch(`/api/restaurants/${restaurant!.id}/menu-items`, { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }) })
    fetchData()
  }

  async function updateAvailability(itemId: string, field: 'isAvailable' | 'isSoldOut', value: boolean) {
    const item = menuItems.find(i => i.id === itemId)
    if (!item) return
    await fetch(`/api/restaurants/${restaurant!.id}/menu-items`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...item, [field]: value }),
    })
    fetchData()
  }

  async function addCategory(name: string) {
    await fetch(`/api/restaurants/${restaurant!.id}/categories`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, sortOrder: categories.length }),
    })
    fetchData()
  }

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!restaurant) {
    return <CreateRestaurantView onCreated={fetchData} role={(session?.user as { role?: string } | undefined)?.role} />
  }

  const restaurantUrl = restaurant ? `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/restaurants/${restaurant.slug}` : ''
  const lastUpdated = restaurant?.lastAvailabilityUpdate
    ? new Date(restaurant.lastAvailabilityUpdate).toLocaleString()
    : 'Never updated'
  const updatedToday = restaurant?.lastAvailabilityUpdate
    ? new Date(restaurant.lastAvailabilityUpdate).toDateString() === new Date().toDateString()
    : false

  const inputClass = 'w-full px-3 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-violet-500 transition-all'

  return (
    <div className="min-h-screen bg-[#030308]">
      {/* Top bar */}
      <header className="sticky top-0 z-30 bg-black/80 backdrop-blur-xl border-b border-white/5 px-4 sm:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 to-rose-600 flex items-center justify-center">
            <UtensilsCrossed className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="font-heading font-bold text-white text-base">{restaurant?.name || 'My Restaurant'}</div>
            <div className="text-gray-500 text-xs">Restaurant Dashboard</div>
          </div>
        </div>
        <a href="/" className="text-xs text-gray-500 hover:text-white transition-colors flex items-center gap-1">
          ♄ SATURN <ChevronRight className="w-3 h-3" />
        </a>
      </header>

      {/* Tabs */}
      <div className="border-b border-white/5 bg-black/40 sticky top-[73px] z-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 flex gap-1 overflow-x-auto scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-shrink-0 px-4 py-3.5 text-sm font-medium transition-all duration-200 border-b-2 ${
                activeTab === tab
                  ? 'text-violet-300 border-violet-500'
                  : 'text-gray-500 border-transparent hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8">

        {/* OVERVIEW */}
        {activeTab === 'Overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Menu Items', value: menuItems.length },
                { label: 'Categories', value: categories.length },
                { label: 'Available Items', value: menuItems.filter(i => i.isAvailable && !i.isSoldOut).length },
                { label: "Today's Specials", value: menuItems.filter(i => i.isTodaySpecial).length },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl border border-white/5 bg-white/[0.02] p-5">
                  <div className="text-gray-500 text-xs uppercase tracking-wider mb-2">{s.label}</div>
                  <div className="font-heading font-extrabold text-3xl text-white">{s.value}</div>
                </div>
              ))}
            </div>
            {!updatedToday && (
              <div className="flex items-center gap-3 p-4 rounded-2xl border border-amber-500/20 bg-amber-500/5">
                <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0" />
                <div>
                  <div className="text-amber-300 text-sm font-medium">Availability not updated today</div>
                  <div className="text-amber-500/70 text-xs">Last updated: {lastUpdated}. Consider updating your menu availability.</div>
                </div>
                <button onClick={() => setActiveTab('Availability')} className="ml-auto text-xs text-amber-400 underline flex-shrink-0">Update now</button>
              </div>
            )}
            <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="font-heading font-bold text-white">Restaurant Info</div>
                <button onClick={() => setActiveTab('Settings')} className="text-xs text-violet-400 hover:text-violet-300">Edit</button>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex gap-2"><span className="text-gray-500 w-24">URL:</span><a href={restaurantUrl} target="_blank" className="text-violet-400 hover:underline truncate">{restaurantUrl}</a></div>
                <div className="flex gap-2"><span className="text-gray-500 w-24">Phone:</span><span className="text-gray-300">{restaurant?.phone || 'Not set'}</span></div>
                <div className="flex gap-2"><span className="text-gray-500 w-24">Last Update:</span><span className="text-gray-300">{lastUpdated}</span></div>
              </div>
            </div>
          </div>
        )}

        {/* MENU ITEMS */}
        {activeTab === 'Menu Items' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-heading font-bold text-white text-xl">Menu Items</h2>
              <button
                onClick={() => { setEditingItem(null); setShowAddItem(true) }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 text-white text-sm font-semibold hover:scale-105 transition-all"
              >
                <PlusCircle className="w-4 h-4" /> Add Item
              </button>
            </div>

            {showAddItem && (
              <div className="mb-6 rounded-2xl border border-violet-500/20 bg-violet-500/5 p-6">
                <h3 className="font-heading font-bold text-white mb-4">{editingItem ? 'Edit Item' : 'Add New Item'}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Item name *" className={inputClass} />
                  <input value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} placeholder="Price (e.g. 12.99) *" type="number" step="0.01" className={inputClass} />
                  <input value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="Description" className={inputClass} />
                  <input value={form.image} onChange={e => setForm(f => ({ ...f, image: e.target.value }))} placeholder="Image URL (optional)" className={inputClass} />
                  <select value={form.categoryId} onChange={e => setForm(f => ({ ...f, categoryId: e.target.value }))} className={inputClass}>
                    <option value="">No category</option>
                    {categories.map(c => <option key={c.id} value={c.id} className="bg-[#0d0d1a]">{c.name}</option>)}
                  </select>
                  <div className="flex gap-4 items-center">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={form.isVeg} onChange={e => setForm(f => ({ ...f, isVeg: e.target.checked }))} className="accent-green-500" />
                      <span className="text-sm text-gray-300">Vegetarian</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={form.isTodaySpecial} onChange={e => setForm(f => ({ ...f, isTodaySpecial: e.target.checked }))} className="accent-violet-500" />
                      <span className="text-sm text-gray-300">Today's Special</span>
                    </label>
                  </div>
                </div>
                <div className="flex gap-3 mt-4">
                  <button onClick={saveItem} className="px-6 py-2.5 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 text-white text-sm font-semibold">Save</button>
                  <button onClick={() => { setShowAddItem(false); setEditingItem(null) }} className="px-6 py-2.5 rounded-full border border-white/10 text-gray-400 text-sm">Cancel</button>
                </div>
              </div>
            )}

            <div className="space-y-3">
              {menuItems.length === 0 && (
                <div className="text-center py-16 text-gray-600">No menu items yet. Add your first item above.</div>
              )}
              {menuItems.map((item) => (
                <div key={item.id} className="flex items-center gap-4 p-4 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.03] transition-colors">
                  {item.image && <img src={item.image} alt={item.name} className="w-14 h-14 rounded-xl object-cover flex-shrink-0" />}
                  {!item.image && <div className="w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0 text-2xl">🍽️</div>}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-white font-semibold text-sm">{item.name}</span>
                      {item.isVeg && <span className="text-[10px] px-1.5 py-0.5 rounded bg-green-500/15 text-green-400 border border-green-500/20">VEG</span>}
                      {item.isTodaySpecial && <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-400 border border-amber-500/20">SPECIAL</span>}
                      {item.isSoldOut && <span className="text-[10px] px-1.5 py-0.5 rounded bg-red-500/15 text-red-400 border border-red-500/20">SOLD OUT</span>}
                    </div>
                    <div className="text-gray-500 text-xs truncate">{item.description}</div>
                    <div className="text-violet-400 font-semibold text-sm mt-1">${item.price.toFixed(2)}</div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button
                      onClick={() => { setEditingItem(item); setForm({ name: item.name, description: item.description || '', price: item.price.toString(), categoryId: item.categoryId || '', isVeg: item.isVeg, isTodaySpecial: item.isTodaySpecial, image: item.image || '' }); setShowAddItem(true) }}
                      className="p-2 rounded-lg text-gray-500 hover:text-white hover:bg-white/5 transition-colors"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button onClick={() => deleteItem(item.id)} className="p-2 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-500/5 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CATEGORIES */}
        {activeTab === 'Categories' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-heading font-bold text-white text-xl">Categories</h2>
              <button
                onClick={() => { const name = prompt('Category name:'); if (name?.trim()) addCategory(name.trim()) }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 text-white text-sm font-semibold hover:scale-105 transition-all"
              >
                <PlusCircle className="w-4 h-4" /> Add Category
              </button>
            </div>
            <div className="space-y-3">
              {categories.length === 0 && <div className="text-center py-16 text-gray-600">No categories yet.</div>}
              {categories.map((cat) => (
                <div key={cat.id} className="flex items-center justify-between p-4 rounded-2xl border border-white/5 bg-white/[0.02]">
                  <span className="text-white font-medium">{cat.name}</span>
                  <span className="text-gray-500 text-xs">{menuItems.filter(i => i.categoryId === cat.id).length} items</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* AVAILABILITY */}
        {activeTab === 'Availability' && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <h2 className="font-heading font-bold text-white text-xl">Availability Manager</h2>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-500 mb-6">
              <Clock className="w-3.5 h-3.5" />
              Last updated: {lastUpdated}
              {!updatedToday && <span className="text-amber-400 ml-2">⚠ Not updated today</span>}
            </div>
            <p className="text-gray-400 text-sm mb-6">
              Toggle item availability below. Changes are saved immediately and shown to customers. The last-updated timestamp is always displayed on the public menu.
            </p>
            <div className="space-y-3">
              {menuItems.map((item) => (
                <div key={item.id} className="flex items-center gap-4 p-4 rounded-2xl border border-white/5 bg-white/[0.02]">
                  <div className="flex-1">
                    <div className="text-white text-sm font-medium">{item.name}</div>
                    <div className="text-gray-500 text-xs">${item.price.toFixed(2)}</div>
                  </div>
                  <div className="flex items-center gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <span className="text-xs text-gray-400">Available</span>
                      <button
                        onClick={() => updateAvailability(item.id, 'isAvailable', !item.isAvailable)}
                        className={`transition-colors ${item.isAvailable ? 'text-green-400' : 'text-gray-600'}`}
                      >
                        {item.isAvailable ? <ToggleRight className="w-6 h-6" /> : <ToggleLeft className="w-6 h-6" />}
                      </button>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <span className="text-xs text-gray-400">Sold Out</span>
                      <button
                        onClick={() => updateAvailability(item.id, 'isSoldOut', !item.isSoldOut)}
                        className={`transition-colors ${item.isSoldOut ? 'text-red-400' : 'text-gray-600'}`}
                      >
                        {item.isSoldOut ? <ToggleRight className="w-6 h-6" /> : <ToggleLeft className="w-6 h-6" />}
                      </button>
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* QR CODE */}
        {activeTab === 'QR Code' && restaurant && (
          <div className="max-w-md mx-auto text-center">
            <h2 className="font-heading font-bold text-white text-xl mb-2">Your Restaurant QR Code</h2>
            <p className="text-gray-400 text-sm mb-8">Customers scan this to view your digital menu instantly.</p>
            <div className="qr-wrapper rounded-3xl border border-white/10 bg-white p-8 inline-block mb-6">
              <QRCodeSVG value={restaurantUrl} size={220} level="H" includeMargin />
            </div>
            <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4 mb-6 text-left">
              <div className="text-xs text-gray-500 mb-1">Your menu URL</div>
              <div className="text-violet-400 text-sm break-all">{restaurantUrl}</div>
            </div>
            <div className="flex gap-3 justify-center">
              <a href={restaurantUrl} target="_blank" className="px-6 py-2.5 rounded-full border border-white/10 text-gray-300 text-sm hover:bg-white/5 transition-colors">
                Preview Menu
              </a>
              <button
                onClick={() => {
                  const svg = document.querySelector('.qr-wrapper svg') as SVGElement
                  if (!svg) return
                  const data = new XMLSerializer().serializeToString(svg)
                  const blob = new Blob([data], { type: 'image/svg+xml' })
                  const url = URL.createObjectURL(blob)
                  const a = document.createElement('a')
                  a.href = url; a.download = `${restaurant.slug}-qr.svg`; a.click()
                }}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 text-white text-sm font-semibold hover:scale-105 transition-all"
              >
                <Download className="w-4 h-4" /> Download QR
              </button>
            </div>
          </div>
        )}

        {/* SETTINGS */}
        {activeTab === 'Settings' && restaurant && (
          <div className="max-w-xl">
            <h2 className="font-heading font-bold text-white text-xl mb-6">Restaurant Settings</h2>
            <SettingsForm restaurant={restaurant} onSave={fetchData} />
          </div>
        )}
      </div>
    </div>
  )
}

function SettingsForm({ restaurant, onSave }: { restaurant: Restaurant; onSave: () => void }) {
  const [form, setForm] = useState({
    name: restaurant.name,
    description: restaurant.description || '',
    phone: restaurant.phone || '',
    logo: restaurant.logo || '',
  })
  const [saving, setSaving] = useState(false)

  async function save() {
    setSaving(true)
    await fetch(`/api/restaurants/${restaurant.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
    setSaving(false)
    onSave()
  }

  const inputClass = 'w-full px-3 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-violet-500 transition-all'

  return (
    <div className="space-y-5">
      <div>
        <label className="block text-xs text-gray-400 uppercase tracking-wide mb-2">Restaurant Name</label>
        <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className={inputClass} />
      </div>
      <div>
        <label className="block text-xs text-gray-400 uppercase tracking-wide mb-2">Description</label>
        <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} rows={3} className={inputClass + ' resize-none'} />
      </div>
      <div>
        <label className="block text-xs text-gray-400 uppercase tracking-wide mb-2">Phone</label>
        <input value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} className={inputClass} />
      </div>
      <div>
        <label className="block text-xs text-gray-400 uppercase tracking-wide mb-2">Logo URL</label>
        <input value={form.logo} onChange={e => setForm(f => ({ ...f, logo: e.target.value }))} placeholder="https://..." className={inputClass} />
      </div>
      <button onClick={save} disabled={saving} className="px-8 py-3 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 text-white font-semibold text-sm hover:scale-105 transition-all disabled:opacity-50">
        {saving ? 'Saving…' : 'Save Changes'}
      </button>
    </div>
  )
}

function CreateRestaurantView({ onCreated, role }: { onCreated: () => void; role?: string }) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [creating, setCreating] = useState(false)
  const [err, setErr] = useState('')

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault()
    setCreating(true)
    setErr('')
    const res = await fetch('/api/restaurants', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, description }),
    })
    const data = await res.json()
    setCreating(false)
    if (!res.ok) {
      setErr(data.error || 'Could not create restaurant')
      return
    }
    onCreated()
  }

  return (
    <div className="min-h-screen bg-[#030308] flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/[0.03] p-8 text-white">
        <h1 className="font-heading font-bold text-2xl mb-2">Launch Your Digital Restaurant</h1>
        <p className="text-gray-400 text-sm mb-6">
          {role === 'RESTAURANT_OWNER'
            ? 'Set up your restaurant profile to generate your QR menu and manage dishes.'
            : 'Restaurant creation requires a Restaurant Owner account.'}
        </p>
        {err && <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300 text-xs mb-4">{err}</div>}
        {role === 'RESTAURANT_OWNER' ? (
          <form onSubmit={handleCreate} className="space-y-4">
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Restaurant Name (e.g. Nebula Kitchen)"
              className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white text-sm outline-none focus:border-violet-500"
            />
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short description"
              rows={3}
              className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white text-sm outline-none focus:border-violet-500 resize-none"
            />
            <button
              type="submit"
              disabled={creating}
              className="w-full py-3 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 text-white font-semibold text-sm"
            >
              {creating ? 'Creating...' : 'Create Restaurant'}
            </button>
          </form>
        ) : (
          <a href="/dashboard" className="block text-center py-3 rounded-full border border-white/15 text-sm text-gray-300 hover:bg-white/5">
            Back to Dashboard
          </a>
        )}
      </div>
    </div>
  )
}
