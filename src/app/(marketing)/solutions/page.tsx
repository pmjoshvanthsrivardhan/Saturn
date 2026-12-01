'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import {
  Globe,
  UtensilsCrossed,
  ShoppingBag,
  Building2,
  Sparkles,
  CheckCircle2,
} from 'lucide-react'

const solutions = [
  {
    id: 'web',
    name: 'SATURN WEB',
    emoji: '🌐',
    icon: Globe,
    tagline: 'Your Digital Presence, Perfected',
    color: 'from-violet-600 to-blue-600',
    borderColor: 'border-violet-500/30',
    glowColor: 'rgba(139,92,246,0.1)',
    description:
      'From personal portfolios to full e-commerce platforms, SATURN Web delivers premium websites that drive results. Every pixel crafted with purpose.',
    features: [
      'Custom website design & development',
      'E-commerce & online store setup',
      'Portfolio & personal brand sites',
      'Corporate & startup websites',
      'SEO-optimised clean architecture',
      'Custom CMS & admin dashboard',
      'Website analytics & performance',
      'Domain & hosting integration',
      'Website management & updates',
      'Mobile-responsive layouts',
    ],
    cta: 'Start My Website',
    href: '/contact?service=web',
  },
  {
    id: 'restaurants',
    name: 'SATURN RESTAURANTS',
    emoji: '🍽️',
    icon: UtensilsCrossed,
    tagline: 'Complete Restaurant Digitalisation',
    color: 'from-orange-500 to-rose-600',
    borderColor: 'border-orange-500/30',
    glowColor: 'rgba(249,115,22,0.1)',
    description:
      'Give every restaurant its own digital universe — a stunning QR menu customers love, and a powerful dashboard owners trust. No technical knowledge required.',
    features: [
      'Beautiful digital QR code menu',
      'Unique restaurant URL & QR download',
      'Food categories, images & descriptions',
      'Price management & currency display',
      'Veg / non-veg visual indicators',
      "Today's special item highlights",
      'Real-time availability management',
      'Sold-out item management',
      'Owner dashboard with full control',
      'Last-updated timestamp display',
    ],
    cta: 'Digitise My Restaurant',
    href: '/contact?service=restaurants',
  },
  {
    id: 'retail',
    name: 'SATURN RETAIL',
    emoji: '🛍️',
    icon: ShoppingBag,
    tagline: 'Smart Shopping, Reinvented',
    color: 'from-emerald-500 to-teal-600',
    borderColor: 'border-emerald-500/30',
    glowColor: 'rgba(16,185,129,0.1)',
    description:
      'Take your store digital. Whether you run a supermarket, boutique, or electronics store — SATURN Retail puts your products in front of every customer.',
    features: [
      'Digital product catalogue creation',
      'Product images, prices & descriptions',
      'Category filters & search',
      'Stock availability tracking',
      'QR-based product browsing',
      'Admin login & inventory control',
      'Product add / edit / delete',
      'Multi-category organisation',
      'Real-time stock updates',
      'Mobile-first shopping experience',
    ],
    cta: 'Take My Store Online',
    href: '/contact?service=retail',
  },
  {
    id: 'business',
    name: 'SATURN BUSINESS',
    emoji: '🏢',
    icon: Building2,
    tagline: 'Make Your Office Online',
    color: 'from-blue-500 to-cyan-600',
    borderColor: 'border-blue-500/30',
    glowColor: 'rgba(59,130,246,0.1)',
    description:
      "Transform your physical office into a powerful digital operation. Manage clients, services, appointments and teams — all from one intelligent platform.",
    features: [
      'Professional company website',
      'Service listings & portfolio showcase',
      'Online appointment & booking system',
      'Enquiry & lead management',
      'Team & employee directory pages',
      'Customer relationship management',
      'Business analytics dashboard',
      'Digital contact & enquiry forms',
      'Multi-user team access',
      'Subscription & billing management',
    ],
    cta: 'Go Online Now',
    href: '/contact?service=business',
  },
  {
    id: 'custom',
    name: 'SATURN CUSTOM',
    emoji: '✨',
    icon: Sparkles,
    tagline: 'Build the Impossible',
    color: 'from-fuchsia-500 to-violet-600',
    borderColor: 'border-fuchsia-500/30',
    glowColor: 'rgba(217,70,239,0.1)',
    description:
      "Have a vision that doesn't fit any template? SATURN Custom engineering team will design, architect and build your exact digital idea from scratch.",
    features: [
      'Custom web & mobile applications',
      'API integrations & third-party systems',
      'AI-powered tools & chatbots',
      'SaaS platform development',
      'Custom dashboards & analytics',
      'Business process automation',
      'Scalable cloud infrastructure',
      'Dedicated project management',
      'Ongoing maintenance & support',
      'Full source code ownership',
    ],
    cta: 'Tell Us Your Vision',
    href: '/contact?service=custom',
  },
]

export default function SolutionsPage() {
  return (
    <main className="min-h-screen bg-black pt-24 pb-20">
      {/* Hero */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-violet-950/20 via-black to-black" />
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-violet-600/10 blur-3xl" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-xs font-semibold tracking-[0.3em] text-violet-400 uppercase mb-6">
              Our Solutions
            </span>
            <h1
              className="font-heading font-extrabold text-white leading-tight mb-6"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
            >
              ONE UNIVERSE.{' '}
              <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                INFINITE POSSIBILITIES.
              </span>
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
              Five specialised departments. Each designed to digitally transform
              a specific type of business. All powered by the SATURN platform.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Solutions */}
      <section className="px-4 max-w-7xl mx-auto">
        <div className="space-y-10">
          {solutions.map((sol, i) => {
            const Icon = sol.icon
            return (
              <motion.div
                key={sol.id}
                id={sol.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7 }}
                className={`relative rounded-3xl border ${sol.borderColor} bg-white/[0.02] overflow-hidden`}
                style={{ boxShadow: `0 0 60px ${sol.glowColor}` }}
              >
                {/* Top gradient bar */}
                <div className={`h-1 w-full bg-gradient-to-r ${sol.color}`} />

                <div className="p-8 lg:p-12">
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-8">
                    <div className="flex items-center gap-4">
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${sol.color} flex items-center justify-center`}>
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold tracking-[0.2em] text-gray-500 uppercase">
                          {sol.name}
                        </div>
                        <div className={`text-lg font-bold bg-gradient-to-r ${sol.color} bg-clip-text text-transparent`}>
                          {sol.tagline}
                        </div>
                      </div>
                    </div>
                    <Link
                      href={sol.href}
                      className={`flex-shrink-0 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r ${sol.color} text-white font-semibold text-sm hover:scale-105 hover:opacity-90 transition-all duration-300 shadow-lg`}
                    >
                      {sol.cta}
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </Link>
                  </div>

                  <p className="text-gray-300 text-base leading-relaxed mb-8 max-w-3xl">
                    {sol.description}
                  </p>

                  {/* Features grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                    {sol.features.map((feature, fi) => (
                      <div
                        key={fi}
                        className="flex items-start gap-2.5 p-3 rounded-xl bg-white/[0.03] border border-white/5"
                      >
                        <CheckCircle2 className="w-4 h-4 text-violet-400 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-400 text-xs leading-snug">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 max-w-3xl mx-auto text-center mt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading font-extrabold text-2xl text-white mb-4">
            Not sure which solution fits you?
          </h2>
          <p className="text-gray-400 mb-8">
            Talk to SATURN AI or contact our team — we'll guide you to the
            perfect digital solution for your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 text-white font-semibold hover:scale-105 transition-all duration-300 shadow-xl shadow-violet-500/30"
            >
              Contact SATURN
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-white/20 bg-white/5 text-white font-semibold hover:bg-white/10 transition-all duration-300"
            >
              Get Started Free
            </Link>
          </div>
        </motion.div>
      </section>
    </main>
  )
}
