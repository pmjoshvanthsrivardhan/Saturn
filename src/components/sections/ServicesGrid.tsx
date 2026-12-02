'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Globe, UtensilsCrossed, ShoppingBag, Building2, Sparkles, ArrowRight, MessageCircle } from 'lucide-react'

const services = [
  { icon: Globe, name: 'SATURN Web', title: 'Websites that convert', text: 'Custom websites for businesses, startups, portfolios and online stores. Built for speed, designed to turn visitors into customers.', href: '/solutions#web' },
  { icon: UtensilsCrossed, name: 'SATURN Restaurants', title: 'QR menus & dashboards', text: 'Digital menus with a unique QR code, plus a dashboard to manage items, prices and availability in real time.', href: '/solutions#restaurants' },
  { icon: ShoppingBag, name: 'SATURN Retail', title: 'Digital product catalogues', text: 'Showcase your products and manage inventory online, turning your store into a 24/7 digital showroom.', href: '/solutions#retail' },
  { icon: Building2, name: 'SATURN Business', title: 'Your office, online', text: 'Complete digital platforms for offices, agencies and service providers: one place for your whole operation.', href: '/solutions#business' },
  { icon: Sparkles, name: 'SATURN Custom', title: 'Built around your idea', text: 'Have something specific in mind? We design and build custom digital solutions around your exact requirements.', href: '/solutions#custom' },
]

export default function ServicesGrid() {
  return (
    <section id="services" className="section-y relative">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">What we build</span>
          <h2 className="mt-4 text-balance text-4xl font-bold tracking-tight text-white md:text-5xl">
            Five solutions. One partner.
          </h2>
          <p className="mt-4 text-lg text-white/60">Everything your business needs to look professional and operate online.</p>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="card-pro group flex flex-col p-7"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-gold/20 bg-gold/10 text-gold">
                <s.icon className="h-6 w-6" />
              </div>
              <p className="mt-6 text-xs font-medium uppercase tracking-[0.16em] text-white/40">{s.name}</p>
              <h3 className="mt-1.5 text-xl font-semibold text-white">{s.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-white/60">{s.text}</p>
              <Link href={s.href} className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-gold transition-all group-hover:gap-3">
                Learn more <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="flex flex-col justify-between rounded-2xl border border-gold/30 bg-gradient-to-br from-gold/15 via-black/55 to-black/70 backdrop-blur-md p-7"
          >
            <MessageCircle className="h-8 w-8 text-gold" />
            <div className="mt-6">
              <h3 className="text-xl font-semibold text-white">Not sure what you need?</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/70">Tell us about your business and we&apos;ll recommend the right solution.</p>
              <Link href="/contact" className="btn-gold mt-6">Talk to us</Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
