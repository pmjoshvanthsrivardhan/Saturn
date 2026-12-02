import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import HeroSection from '@/components/sections/HeroSection'
import ServicesGrid from '@/components/sections/ServicesGrid'
import ProcessSection from '@/components/sections/ProcessSection'
import StatsSection from '@/components/sections/StatsSection'
import SpaceBackdrop from '@/components/three/SpaceBackdrop'

export default function HomePage() {
  return (
    <main className="relative">
      <SpaceBackdrop />
      <div className="relative z-10">
        <HeroSection />
        <ServicesGrid />
        <ProcessSection />
        <StatsSection />

        <section className="section-y relative">
          <div className="container-x">
            <div className="relative overflow-hidden rounded-3xl border border-gold/25 bg-gradient-to-br from-gold/15 via-black/60 to-black/80 px-6 py-16 text-center backdrop-blur md:px-16 md:py-20">
              <h2 className="mx-auto max-w-3xl text-balance text-4xl font-bold tracking-tight text-white md:text-5xl">
                Ready to take your business online?
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-lg text-white/70">
                Tell us about your project and we&apos;ll get back to you with the best way to bring it to life.
              </p>
              <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link href="/contact" className="btn-gold px-8 py-3.5 text-base">
                  Start your project <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/ai" className="btn-outline px-8 py-3.5 text-base">Ask SATURN AI</Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
