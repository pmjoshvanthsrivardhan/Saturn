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

const departments = [
  {
    id: 'web',
    name: 'SATURN WEB',
    tagline: 'Your Digital Presence, Perfected',
    icon: Globe,
    color: 'from-violet-600 to-blue-600',
    glow: 'shadow-violet-500/30',
    description:
      'We craft bespoke digital experiences that capture your brand essence and convert visitors into customers.',
    features: [
      'Custom website design & development',
      'E-commerce & online stores',
      'Portfolio & personal brands',
      'Corporate & startup websites',
      'SEO-optimised architecture',
      'Admin dashboard & CMS',
      'Website analytics & insights',
      'Domain & hosting integration',
    ],
    href: '/solutions#web',
  },
  {
    id: 'restaurants',
    name: 'SATURN RESTAURANTS',
    tagline: 'Dine in the Digital Era',
    icon: UtensilsCrossed,
    color: 'from-orange-500 to-rose-600',
    glow: 'shadow-orange-500/30',
    description:
      'A complete restaurant digitization platform — from QR menus customers love to dashboards owners rely on.',
    features: [
      'Beautiful digital QR menus',
      'Unique restaurant URL & QR code',
      'Food categories, images & prices',
      'Veg / non-veg & special indicators',
      'Real-time availability management',
      'Owner dashboard with full control',
      'Daily availability reminders',
      'Last-updated timestamp display',
    ],
    href: '/solutions#restaurants',
  },
  {
    id: 'retail',
    name: 'SATURN RETAIL',
    tagline: 'Smart Shopping, Reinvented',
    icon: ShoppingBag,
    color: 'from-emerald-500 to-teal-600',
    glow: 'shadow-emerald-500/30',
    description:
      'Take your store online with a beautiful digital catalogue — supermarkets, boutiques, electronics, and beyond.',
    features: [
      'Digital product catalogues',
      'Product images, prices & stock',
      'Category & search filters',
      'QR-based product browsing',
      'Inventory management dashboard',
      'Stock availability controls',
      'Admin login & product updates',
      'Multi-store management',
    ],
    href: '/solutions#retail',
  },
  {
    id: 'business',
    name: 'SATURN BUSINESS',
    tagline: 'Make Your Office Online',
    icon: Building2,
    color: 'from-blue-500 to-cyan-600',
    glow: 'shadow-blue-500/30',
    description:
      'Transform your physical office into a powerful online platform. Serve customers, manage teams, and grow digitally.',
    features: [
      'Professional company websites',
      'Service listings & portfolio',
      'Appointment & booking system',
      'Online enquiry management',
      'Team & employee pages',
      'Customer management CRM',
      'Business dashboard & analytics',
      'Digital contact & lead forms',
    ],
    href: '/solutions#business',
  },
  {
    id: 'custom',
    name: 'SATURN CUSTOM',
    tagline: 'Build the Impossible',
    icon: Sparkles,
    color: 'from-fuchsia-500 to-violet-600',
    glow: 'shadow-fuchsia-500/30',
    description:
      'Have a unique vision? We engineer fully custom digital solutions tailored to your exact requirements.',
    features: [
      'Custom web & mobile applications',
      'API integrations & automation',
      'AI-powered tools & chatbots',
      'SaaS platform development',
      'Custom dashboards & analytics',
      'Third-party system integration',
      'Scalable cloud architecture',
      'Dedicated project management',
    ],
    href: '/solutions#custom',
  },
]

export default function DepartmentsSection() {
  return (
    <section className="relative py-28 px-4 bg-black/35 backdrop-blur-[2px]" id="departments">
      {/* Faint grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(139,92,246,1) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,1) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="inline-block text-xs font-semibold tracking-[0.3em] text-violet-400 uppercase mb-4">
            Departments
          </span>
          <h2
            className="font-heading font-extrabold text-white leading-tight mb-4"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
          >
            FIVE DEPARTMENTS.{' '}
            <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
              ONE UNIVERSE.
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Each SATURN department is a specialised platform built to solve a
            specific business challenge — beautifully and completely.
          </p>
        </motion.div>

        <div className="space-y-8">
          {departments.map((dept, i) => {
            const Icon = dept.icon
            const isEven = i % 2 === 0
            return (
              <motion.div
                key={dept.id}
                initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="group relative rounded-3xl border border-white/10 bg-black/65 backdrop-blur-md hover:bg-black/75 hover:border-white/20 transition-all duration-500 overflow-hidden"
              >
                {/* Gradient glow */}
                <div
                  className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700`}
                  style={{
                    background: `radial-gradient(ellipse 60% 60% at ${isEven ? '0% 50%' : '100% 50%'}, rgba(139,92,246,0.06) 0%, transparent 70%)`,
                  }}
                />

                <div
                  className={`relative z-10 flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 lg:gap-16 p-8 lg:p-12`}
                >
                  {/* Info side */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-4 mb-5">
                      <div
                        className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${dept.color} p-0.5 flex-shrink-0`}
                      >
                        <div className="w-full h-full rounded-[14px] bg-black/50 flex items-center justify-center">
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                      </div>
                      <div>
                        <div className="text-xs font-semibold tracking-[0.2em] text-gray-500 uppercase">
                          {dept.name}
                        </div>
                        <div
                          className={`text-sm font-medium bg-gradient-to-r ${dept.color} bg-clip-text text-transparent`}
                        >
                          {dept.tagline}
                        </div>
                      </div>
                    </div>

                    <p className="text-gray-300 text-base leading-relaxed mb-6">
                      {dept.description}
                    </p>

                    <Link
                      href={dept.href}
                      className={`inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r ${dept.color} text-white text-sm font-semibold hover:scale-105 hover:shadow-xl ${dept.glow} transition-all duration-300`}
                    >
                      Explore {dept.name.split(' ')[1]}
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17 8l4 4m0 0l-4 4m4-4H3"
                        />
                      </svg>
                    </Link>
                  </div>

                  {/* Features side */}
                  <div className="flex-1 min-w-0">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {dept.features.map((feature, fi) => (
                        <div
                          key={fi}
                          className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/5"
                        >
                          <CheckCircle2 className="w-4 h-4 text-violet-400 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-300 text-sm leading-snug">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
