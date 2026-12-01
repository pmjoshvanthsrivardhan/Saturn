'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Globe, UtensilsCrossed, ShoppingBag, Building2, Sparkles, ArrowRight } from 'lucide-react'
import Link from 'next/link'

const services = [
  {
    icon: Globe,
    name: 'SATURN WEB',
    tagline: 'Your Digital Presence',
    description:
      'Custom websites for businesses, startups, portfolios and e-commerce. Built for speed, designed to convert.',
    href: '/solutions#web',
    color: 'from-violet-500 to-blue-500',
    glow: 'shadow-violet-500/20',
  },
  {
    icon: UtensilsCrossed,
    name: 'SATURN RESTAURANTS',
    tagline: 'Dine in the Digital Era',
    description:
      'Complete restaurant management with QR menus and digital dashboards. Streamline operations and delight customers.',
    href: '/solutions#restaurants',
    color: 'from-orange-500 to-red-500',
    glow: 'shadow-orange-500/20',
  },
  {
    icon: ShoppingBag,
    name: 'SATURN RETAIL',
    tagline: 'Smart Shopping Reinvented',
    description:
      'Digital product catalogs and inventory management for retail. Transform your store into a 24/7 digital showroom.',
    href: '/solutions#retail',
    color: 'from-emerald-500 to-teal-500',
    glow: 'shadow-emerald-500/20',
  },
  {
    icon: Building2,
    name: 'SATURN BUSINESS',
    tagline: 'Make Your Office Online',
    description:
      'Complete digital platforms for offices, agencies and service providers. Your entire business, beautifully online.',
    href: '/solutions#business',
    color: 'from-blue-500 to-cyan-500',
    glow: 'shadow-blue-500/20',
  },
  {
    icon: Sparkles,
    name: 'SATURN CUSTOM',
    tagline: 'Build the Impossible',
    description:
      'Custom digital solutions crafted to your unique vision. If you can dream it, SATURN can build it.',
    href: '/solutions#custom',
    color: 'from-pink-500 to-violet-500',
    glow: 'shadow-pink-500/20',
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
}

function ServiceCard({ service, index }: { service: (typeof services)[0]; index: number }) {
  const Icon = service.icon
  return (
    <motion.div
      variants={cardVariants}
      className={`group relative glass rounded-2xl p-6 flex flex-col gap-4 hover:border-white/20 transition-all duration-300 hover:shadow-2xl hover:${service.glow} hover:-translate-y-1`}
    >
      {/* Icon */}
      <div
        className={`inline-flex w-12 h-12 rounded-xl bg-gradient-to-br ${service.color} items-center justify-center shadow-lg`}
      >
        <Icon className="w-6 h-6 text-white" />
      </div>

      {/* Text */}
      <div className="flex-1">
        <p className="text-xs font-bold tracking-[0.15em] text-gray-500 uppercase mb-1">
          {service.name}
        </p>
        <h3 className="font-heading font-bold text-xl text-white mb-2">{service.tagline}</h3>
        <p className="text-sm text-gray-400 leading-relaxed">{service.description}</p>
      </div>

      {/* CTA */}
      <Link
        href={service.href}
        className={`inline-flex items-center gap-2 text-sm font-semibold bg-gradient-to-r ${service.color} bg-clip-text text-transparent group-hover:gap-3 transition-all duration-200`}
      >
        Explore <ArrowRight className={`w-4 h-4 bg-gradient-to-r ${service.color} [&>path]:stroke-current`} />
      </Link>

      {/* Hover glow */}
      <div
        className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none`}
      />
    </motion.div>
  )
}

export default function ServicesGrid() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="relative py-28 px-4">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-radial from-violet-900/10 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-heading font-extrabold text-4xl md:text-5xl lg:text-6xl text-white mb-4"
          >
            ONE UNIVERSE.{' '}
            <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
              INFINITE POSSIBILITIES.
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-gray-400 text-lg"
          >
            Five specialized departments. One unified vision.
          </motion.p>
        </div>

        {/* Grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.slice(0, 3).map((service, i) => (
            <ServiceCard key={service.name} service={service} index={i} />
          ))}

          {/* Last 2 centered */}
          <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6 lg:w-2/3 lg:mx-auto">
            {services.slice(3).map((service, i) => (
              <ServiceCard key={service.name} service={service} index={i + 3} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
