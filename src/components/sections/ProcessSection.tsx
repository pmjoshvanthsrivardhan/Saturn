'use client'

import { motion } from 'framer-motion'
import { Layers, Gauge, SlidersHorizontal, LifeBuoy } from 'lucide-react'

const steps = [
  { n: '01', title: 'Discover', text: 'We learn your business, your customers and your goals before anything is designed.' },
  { n: '02', title: 'Design', text: 'A custom look and feel that matches your brand and is easy for customers to use.' },
  { n: '03', title: 'Build', text: 'Fast, secure, mobile-first development, with you reviewing progress along the way.' },
  { n: '04', title: 'Launch & support', text: 'We go live together and stay on hand to keep everything running smoothly.' },
]

const why = [
  { icon: Layers, title: 'Built around your business', text: 'Every project is designed for your brand and customers, never a one-size-fits-all template.' },
  { icon: Gauge, title: 'Fast & search-ready', text: 'Performance-focused, SEO-optimised builds that look great on every device.' },
  { icon: SlidersHorizontal, title: 'You stay in control', text: 'Simple dashboards let you update content, menus and products yourself.' },
  { icon: LifeBuoy, title: 'Support that stays', text: 'We don\u2019t disappear after launch. Help is there when you need it.' },
]

export default function ProcessSection() {
  return (
    <section className="section-y relative border-y border-white/5 bg-black/45 backdrop-blur-sm">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">How we work</span>
          <h2 className="mt-4 text-balance text-4xl font-bold tracking-tight text-white md:text-5xl">A clear process, from idea to launch</h2>
        </div>

        <ol className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <motion.li
              key={s.n}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative border-t border-gold/30 pt-6"
            >
              <span className="font-heading text-sm font-semibold text-gold">{s.n}</span>
              <h3 className="mt-3 text-xl font-semibold text-white">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{s.text}</p>
            </motion.li>
          ))}
        </ol>

        <div className="mt-24 grid gap-5 md:grid-cols-2">
          {why.map((w, i) => (
            <motion.div
              key={w.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
              className="card-pro flex gap-5 p-7"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/20 bg-gold/10 text-gold">
                <w.icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">{w.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/60">{w.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
