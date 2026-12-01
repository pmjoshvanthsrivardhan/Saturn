import HeroSection from '@/components/sections/HeroSection'
import ServicesGrid from '@/components/sections/ServicesGrid'
import StatsSection from '@/components/sections/StatsSection'
import DepartmentsSection from '@/components/sections/DepartmentsSection'
import Link from 'next/link'

export default function HomePage() {
  return (
    <main>
      {/* Cinematic Saturn Hero */}
      <HeroSection />

      {/* Services */}
      <ServicesGrid />

      {/* Stats */}
      <StatsSection />

      {/* Departments */}
      <DepartmentsSection />

      {/* Final CTA */}
      <section className="relative py-32 px-4 overflow-hidden" style={{ background: '#000' }}>
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse at 50% 50%, rgba(255,160,40,0.06) 0%, transparent 70%)',
        }} />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
            style={{ border: '1px solid rgba(255,180,60,0.25)', background: 'rgba(255,160,40,0.07)' }}>
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-xs font-semibold tracking-[0.2em] text-amber-300 uppercase">
              Start Your Journey
            </span>
          </div>

          <h2 className="font-heading font-extrabold text-white leading-tight mb-6"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}>
            READY TO ENTER THE{' '}
            <span style={{
              background: 'linear-gradient(135deg, #f5c97a, #d4a040, #f5c97a)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'
            }}>
              SATURN UNIVERSE?
            </span>
          </h2>

          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            Join businesses that have already transformed their digital presence with SATURN. Your universe awaits.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/contact"
              className="inline-flex items-center gap-2 px-10 py-5 rounded-full text-white font-bold text-base tracking-wide hover:scale-105 transition-all duration-300"
              style={{
                background: 'linear-gradient(135deg, rgba(255,165,40,0.3) 0%, rgba(100,70,20,0.3) 100%)',
                border: '1px solid rgba(255,180,60,0.4)',
                boxShadow: '0 0 40px rgba(255,160,40,0.15)',
              }}>
              Get Started
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link href="/about"
              className="inline-flex items-center gap-2 px-10 py-5 rounded-full text-white font-semibold text-base hover:scale-105 transition-all duration-300"
              style={{ border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.03)' }}>
              Learn About SATURN
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
