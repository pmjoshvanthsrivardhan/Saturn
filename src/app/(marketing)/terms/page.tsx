import Link from 'next/link'

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-black text-white pt-28 pb-20 px-4">
      <div className="max-w-3xl mx-auto space-y-6">
        <span className="text-xs font-semibold tracking-[0.3em] text-violet-400 uppercase">Legal</span>
        <h1 className="font-heading font-extrabold text-4xl">Terms &amp; Conditions</h1>
        <p className="text-gray-400 leading-relaxed">
          By accessing and using SATURN digital solutions, websites, restaurant QR menus, retail catalogues, and dashboards, you agree to use our platform responsibly and in accordance with applicable laws.
        </p>
        <p className="text-gray-400 leading-relaxed">
          Business owners remain solely responsible for the accuracy of their menus, pricing, availability status, product listings, and customer communications hosted on SATURN.
        </p>
        <Link href="/register" className="inline-block text-sm text-violet-400 hover:text-violet-300">
          ← Back to Registration
        </Link>
      </div>
    </main>
  )
}
