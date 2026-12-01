'use client'

import { useState, useMemo } from 'react'

interface MenuItem {
  id: string
  name: string
  description: string | null
  price: number
  image: string | null
  isVeg: boolean
  isAvailable: boolean
  isSoldOut: boolean
  isTodaySpecial: boolean
  categoryId: string | null
}

interface MenuCategory {
  id: string
  name: string
  menuItems: MenuItem[]
}

interface Restaurant {
  id: string
  name: string
  logo: string | null
  description: string | null
  address: string | null
  phone: string | null
  menuCategories: MenuCategory[]
}

interface Props {
  restaurant: Restaurant
  lastUpdatedAt: string | null
}

export function MenuPageClient({ restaurant, lastUpdatedAt }: Props) {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState<string>('all')

  const allItems: (MenuItem & { categoryName: string })[] = useMemo(() => {
    return restaurant.menuCategories.flatMap((cat) =>
      cat.menuItems.map((item) => ({ ...item, categoryName: cat.name }))
    )
  }, [restaurant.menuCategories])

  const filteredItems = useMemo(() => {
    return allItems.filter((item) => {
      const matchesSearch =
        !search ||
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.description?.toLowerCase().includes(search.toLowerCase())
      const matchesCategory =
        activeCategory === 'all' || item.categoryId === activeCategory
      return matchesSearch && matchesCategory
    })
  }, [allItems, search, activeCategory])

  const formatPrice = (price: number) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price)

  const formatDate = (iso: string) =>
    new Intl.DateTimeFormat('en-IN', {
      day: '2-digit', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit',
    }).format(new Date(iso))

  const initials = restaurant.name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #0a0a0f 0%, #0d0d1a 50%, #0a0a0f 100%)' }}>
      {/* Header */}
      <header className="border-b border-white/5 bg-black/40 backdrop-blur-xl px-4 py-5">
        <div className="max-w-2xl mx-auto flex items-center gap-4">
          {restaurant.logo ? (
            <img
              src={restaurant.logo}
              alt={restaurant.name}
              className="w-14 h-14 rounded-2xl object-cover border border-white/10"
            />
          ) : (
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-bold border border-white/10"
              style={{ background: 'linear-gradient(135deg, #6e40f3, #a855f7)' }}
            >
              {initials}
            </div>
          )}
          <div className="flex-1 min-w-0">
            <h1 className="text-white font-bold text-xl truncate">{restaurant.name}</h1>
            {restaurant.description && (
              <p className="text-white/50 text-sm mt-0.5 line-clamp-2">{restaurant.description}</p>
            )}
            {restaurant.address && (
              <p className="text-white/40 text-xs mt-1 flex items-center gap-1">
                <span>📍</span> {restaurant.address}
              </p>
            )}
          </div>
        </div>

        {/* Last Updated Badge */}
        {lastUpdatedAt && (
          <div className="max-w-2xl mx-auto mt-3">
            <span
              className="inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-full border"
              style={{ background: 'rgba(110, 64, 243, 0.1)', borderColor: 'rgba(110, 64, 243, 0.3)', color: '#a78bfa' }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              Last updated: {formatDate(lastUpdatedAt)}
            </span>
          </div>
        )}
      </header>

      {/* Sticky search + category tabs */}
      <div
        className="sticky top-0 z-30 border-b border-white/5 backdrop-blur-xl"
        style={{ background: 'rgba(10,10,15,0.9)' }}
      >
        {/* Search bar */}
        <div className="max-w-2xl mx-auto px-4 pt-3 pb-2">
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40 text-sm">🔍</span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search menu…"
              className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm text-white placeholder-white/30 border border-white/10 outline-none focus:border-purple-500/50 transition-colors"
              style={{ background: 'rgba(255,255,255,0.05)' }}
            />
          </div>
        </div>

        {/* Category pills */}
        <div className="max-w-2xl mx-auto px-4 pb-3 overflow-x-auto flex gap-2 scrollbar-hide">
          <button
            onClick={() => setActiveCategory('all')}
            className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              activeCategory === 'all'
                ? 'bg-purple-600 text-white'
                : 'text-white/50 border border-white/10 hover:border-white/20 hover:text-white/80'
            }`}
          >
            All
          </button>
          {restaurant.menuCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat.id
                  ? 'bg-purple-600 text-white'
                  : 'text-white/50 border border-white/10 hover:border-white/20 hover:text-white/80'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Items */}
      <main className="max-w-2xl mx-auto px-4 py-6 space-y-4 pb-20">
        {filteredItems.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-white/30 text-lg">No items found</p>
            <p className="text-white/20 text-sm mt-1">Try a different search or category</p>
          </div>
        ) : (
          filteredItems.map((item) => (
            <div
              key={item.id}
              className="relative rounded-2xl border border-white/8 overflow-hidden transition-all hover:border-white/15"
              style={{ background: 'rgba(255,255,255,0.03)' }}
            >
              {/* Sold Out overlay */}
              {item.isSoldOut && (
                <div
                  className="absolute inset-0 z-10 flex items-center justify-center rounded-2xl"
                  style={{ background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(2px)' }}
                >
                  <span className="bg-red-600 text-white text-xs font-bold px-4 py-2 rounded-full tracking-widest uppercase">
                    Sold Out
                  </span>
                </div>
              )}

              <div className="flex gap-3 p-4">
                {/* Info */}
                <div className="flex-1 min-w-0">
                  {/* Badges row */}
                  <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                    {/* Veg/Non-veg indicator */}
                    <span
                      className={`w-4 h-4 rounded-sm border-2 flex items-center justify-center flex-shrink-0 ${
                        item.isVeg ? 'border-green-500' : 'border-red-500'
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${item.isVeg ? 'bg-green-500' : 'bg-red-500'}`}
                      />
                    </span>
                    {item.isTodaySpecial && (
                      <span
                        className="text-xs font-semibold px-2 py-0.5 rounded-full"
                        style={{ background: 'rgba(234, 179, 8, 0.15)', color: '#fbbf24', border: '1px solid rgba(234,179,8,0.3)' }}
                      >
                        ⭐ Today's Special
                      </span>
                    )}
                    {!item.isAvailable && !item.isSoldOut && (
                      <span
                        className="text-xs font-semibold px-2 py-0.5 rounded-full"
                        style={{ background: 'rgba(239,68,68,0.1)', color: '#f87171', border: '1px solid rgba(239,68,68,0.3)' }}
                      >
                        Unavailable
                      </span>
                    )}
                  </div>

                  <h3 className="text-white font-semibold text-base leading-snug">{item.name}</h3>
                  {item.description && (
                    <p className="text-white/40 text-sm mt-1 line-clamp-2">{item.description}</p>
                  )}
                  <p className="text-purple-400 font-bold text-base mt-2">{formatPrice(Number(item.price))}</p>
                </div>

                {/* Image */}
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 rounded-xl object-cover flex-shrink-0 border border-white/10"
                  />
                ) : (
                  <div
                    className="w-24 h-24 rounded-xl flex-shrink-0 flex items-center justify-center border border-white/8"
                    style={{ background: 'rgba(255,255,255,0.03)' }}
                  >
                    <span className="text-3xl">🍽️</span>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </main>

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 right-0 border-t border-white/5 py-3 text-center"
        style={{ background: 'rgba(10,10,15,0.95)', backdropFilter: 'blur(20px)' }}>
        <p className="text-white/20 text-xs">
          Powered by{' '}
          <span className="text-purple-400 font-semibold">SATURN</span>
        </p>
      </footer>
    </div>
  )
}
