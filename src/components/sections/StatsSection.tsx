'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const stats = [
  { value: 500, suffix: '+', label: 'Businesses Online', description: 'Growing every day' },
  { value: 50, suffix: '+', label: 'Countries Served', description: 'Global reach, local feel' },
  { value: 99.9, suffix: '%', label: 'Uptime Guarantee', description: 'Always on, never down' },
  { value: 24, suffix: '/7', label: 'Expert Support', description: 'We\'ve got your back' },
]

function CountUp({
  to,
  suffix,
  duration = 2000,
  start,
}: {
  to: number
  suffix: string
  duration?: number
  start: boolean
}) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!start) return
    let startTime: number | null = null
    const isDecimal = to % 1 !== 0

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = eased * to
      setCount(isDecimal ? Math.round(current * 10) / 10 : Math.floor(current))
      if (progress < 1) requestAnimationFrame(animate)
    }

    requestAnimationFrame(animate)
  }, [start, to, duration])

  return (
    <span>
      {count}
      {suffix}
    </span>
  )
}

function StatCard({
  stat,
  index,
  start,
}: {
  stat: (typeof stats)[0]
  index: number
  start: boolean
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={start ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="glass rounded-2xl p-8 text-center group hover:-translate-y-1 transition-transform duration-300"
    >
      <div className="font-heading font-extrabold text-5xl md:text-6xl bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent mb-2">
        <CountUp to={stat.value} suffix={stat.suffix} start={start} />
      </div>
      <div className="text-white font-semibold text-lg mb-1">{stat.label}</div>
      <div className="text-gray-500 text-sm">{stat.description}</div>
    </motion.div>
  )
}

export default function StatsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="relative py-28 px-4 overflow-hidden">
      {/* Grid pattern background */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(139,92,246,1) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,1) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
      />

      {/* Violet gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-violet-950/20 via-transparent to-violet-950/20 pointer-events-none" />

      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-violet-600/10 blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-bold tracking-[0.2em] text-violet-400 uppercase mb-4">
            By the numbers
          </span>
          <h2 className="font-heading font-extrabold text-4xl md:text-5xl text-white">
            POWERING THE{' '}
            <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
              DIGITAL FUTURE
            </span>
          </h2>
        </motion.div>

        {/* Stats grid */}
        <div
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} start={isInView} />
          ))}
        </div>
      </div>
    </section>
  )
}
