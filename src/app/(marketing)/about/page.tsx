'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-black pt-24 pb-20">
      {/* Hero */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-violet-950/20 via-black to-black" />
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[700px] h-[300px] rounded-full bg-violet-600/8 blur-3xl" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="inline-block text-xs font-semibold tracking-[0.3em] text-violet-400 uppercase mb-6">About SATURN</span>
            <h1 className="font-heading font-extrabold text-white leading-tight mb-6" style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)' }}>
              WE DON'T JUST BUILD WEBSITES.{' '}
              <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                WE BUILD POSSIBILITIES.
              </span>
            </h1>
            <p className="text-gray-300 text-lg leading-relaxed max-w-3xl mx-auto">
              SATURN is a premium digital solutions company dedicated to bringing businesses, services and operations into the online world. We are not a typical web agency — we are architects of digital universes.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="px-4 max-w-6xl mx-auto mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              label: 'Our Vision',
              heading: '"To create a future where every business has the power to exist, operate and grow digitally."',
              body: 'We envision a world where the size of your budget or the city you live in does not limit your digital potential. Every business — from the neighbourhood restaurant to the global corporation — deserves a world-class digital presence.',
              gradient: 'from-violet-600 to-blue-600',
            },
            {
              label: 'Our Mission',
              heading: '"To simplify technology and make powerful digital experiences accessible to every business."',
              body: 'Technology should not be complicated or exclusive. SATURN exists to remove those barriers. We take complex digital challenges and turn them into elegant, powerful, and intuitive solutions that businesses can actually use.',
              gradient: 'from-blue-600 to-cyan-600',
            },
          ].map((item) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative rounded-3xl border border-white/5 bg-white/[0.02] p-8 overflow-hidden"
            >
              <div className={`h-1 w-16 rounded-full bg-gradient-to-r ${item.gradient} mb-6`} />
              <div className="text-xs font-semibold tracking-[0.2em] text-gray-500 uppercase mb-3">{item.label}</div>
              <blockquote className={`font-heading font-bold text-xl bg-gradient-to-r ${item.gradient} bg-clip-text text-transparent mb-4 leading-snug`}>
                {item.heading}
              </blockquote>
              <p className="text-gray-400 text-sm leading-relaxed">{item.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="px-4 max-w-6xl mx-auto mb-20">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.3em] text-violet-400 uppercase">Our Values</span>
          <h2 className="font-heading font-extrabold text-white text-3xl mt-3">What We Stand For</h2>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { title: 'Innovation', desc: 'We continuously push the boundaries of what digital experiences can be — always forward, never ordinary.', icon: '🚀' },
            { title: 'Excellence', desc: 'Every pixel, every line of code, every interaction is crafted to meet the highest standards of quality.', icon: '✨' },
            { title: 'Accessibility', desc: 'Premium digital solutions should be accessible to every business, not just enterprise giants.', icon: '🌍' },
            { title: 'Reliability', desc: 'Your digital business never sleeps. SATURN ensures your platforms are stable, secure and always available.', icon: '🛡️' },
          ].map((val, i) => (
            <motion.div
              key={val.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl border border-white/5 bg-white/[0.02] p-6 text-center"
            >
              <div className="text-4xl mb-4">{val.icon}</div>
              <h3 className="font-heading font-bold text-white text-lg mb-2">{val.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{val.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="px-4 max-w-4xl mx-auto mb-20">
        <div className="rounded-3xl border border-violet-500/20 bg-violet-500/5 p-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { num: '500+', label: 'Businesses Online' },
              { num: '50+', label: 'Countries Reached' },
              { num: '99.9%', label: 'Uptime Guarantee' },
              { num: '24/7', label: 'Expert Support' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-heading font-extrabold text-3xl bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent mb-1">
                  {stat.num}
                </div>
                <div className="text-gray-500 text-xs uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 max-w-3xl mx-auto text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="font-heading font-extrabold text-2xl text-white mb-4">Ready to build your digital universe?</h2>
          <p className="text-gray-400 mb-8">Join hundreds of businesses that have already transformed with SATURN.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 text-white font-semibold hover:scale-105 transition-all duration-300 shadow-xl shadow-violet-500/30">
              Get Started Today
            </Link>
            <Link href="/solutions" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-white/20 bg-white/5 text-white font-semibold hover:bg-white/10 transition-all duration-300">
              Explore Solutions
            </Link>
          </div>
        </motion.div>
      </section>
    </main>
  )
}
