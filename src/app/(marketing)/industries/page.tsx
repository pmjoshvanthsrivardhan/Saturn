'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import {
  UtensilsCrossed, ShoppingBag, Building2, Heart, GraduationCap,
  Home, Sparkles, Dumbbell, Laptop, TrendingUp, Globe, Camera,
} from 'lucide-react'

const industries = [
  { icon: UtensilsCrossed, name: 'Restaurants & Food', desc: 'QR menus, digital catalogues, and restaurant management platforms.', color: 'from-orange-500 to-rose-600', service: 'restaurants' },
  { icon: ShoppingBag, name: 'Retail & Shopping', desc: 'Supermarkets, boutiques, electronics and clothing stores.', color: 'from-emerald-500 to-teal-600', service: 'retail' },
  { icon: Building2, name: 'Corporate Offices', desc: 'Complete office digitalisation, team portals and client platforms.', color: 'from-blue-500 to-cyan-600', service: 'business' },
  { icon: Heart, name: 'Healthcare & Clinics', desc: 'Patient portals, appointment booking and medical service listings.', color: 'from-rose-500 to-pink-600', service: 'custom' },
  { icon: GraduationCap, name: 'Education', desc: 'Course platforms, institution websites and student portals.', color: 'from-indigo-500 to-violet-600', service: 'custom' },
  { icon: Home, name: 'Real Estate', desc: 'Property listings, virtual tours and agent platforms.', color: 'from-amber-500 to-orange-600', service: 'custom' },
  { icon: Sparkles, name: 'Beauty & Wellness', desc: 'Salon booking systems, spa portfolios and wellness platforms.', color: 'from-fuchsia-500 to-pink-600', service: 'business' },
  { icon: Dumbbell, name: 'Fitness & Sports', desc: 'Gym management, trainer portfolios and fitness class booking.', color: 'from-lime-500 to-green-600', service: 'business' },
  { icon: Laptop, name: 'Technology', desc: 'SaaS platforms, tech startups and software product websites.', color: 'from-violet-500 to-blue-600', service: 'web' },
  { icon: TrendingUp, name: 'Finance & Banking', desc: 'Financial service websites, investor portals and fintech platforms.', color: 'from-sky-500 to-blue-600', service: 'custom' },
  { icon: Globe, name: 'Travel & Tourism', desc: 'Travel agencies, booking platforms and hospitality websites.', color: 'from-teal-500 to-cyan-600', service: 'custom' },
  { icon: Camera, name: 'Media & Creative', desc: 'Portfolio sites, agency websites and creative showcase platforms.', color: 'from-purple-500 to-violet-600', service: 'web' },
]

export default function IndustriesPage() {
  return (
    <main className="min-h-screen bg-black pt-24 pb-20">
      {/* Hero */}
      <section className="relative py-16 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-violet-950/20 via-black to-black" />
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[500px] h-[200px] rounded-full bg-violet-600/10 blur-3xl" />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-block text-xs font-semibold tracking-[0.3em] text-violet-400 uppercase mb-6">
              Industries We Serve
            </span>
            <h1 className="font-heading font-extrabold text-white leading-tight mb-4" style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}>
              EVERY BUSINESS.{' '}
              <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
                EVERY INDUSTRY.
              </span>
            </h1>
            <p className="text-gray-400 text-lg leading-relaxed">
              SATURN builds digital solutions across every industry. No matter what business you run, we have the tools and expertise to take you online.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {industries.map((ind, i) => {
            const Icon = ind.icon
            return (
              <motion.div
                key={ind.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.1 }}
                className="group relative rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/10 p-6 transition-all duration-400 overflow-hidden"
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `radial-gradient(ellipse 60% 60% at 20% 20%, rgba(139,92,246,0.06), transparent)` }} />
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${ind.color} flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-heading font-bold text-white text-base mb-2">{ind.name}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-5">{ind.desc}</p>
                <Link
                  href={`/contact?service=${ind.service}&industry=${encodeURIComponent(ind.name)}`}
                  className={`inline-flex items-center gap-2 text-xs font-semibold bg-gradient-to-r ${ind.color} bg-clip-text text-transparent group-hover:gap-3 transition-all duration-300`}
                >
                  Get a Solution
                  <svg className="w-3 h-3" style={{ stroke: 'url(#grad)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 max-w-3xl mx-auto text-center mt-20">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="font-heading font-extrabold text-2xl text-white mb-4">Don't see your industry?</h2>
          <p className="text-gray-400 mb-8">We work with any business. SATURN Custom can build exactly what you need.</p>
          <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 text-white font-semibold hover:scale-105 transition-all duration-300 shadow-xl shadow-violet-500/30">
            Tell Us About Your Business
          </Link>
        </motion.div>
      </section>
    </main>
  )
}
