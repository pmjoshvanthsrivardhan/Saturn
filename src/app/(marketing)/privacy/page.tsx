import Link from 'next/link'

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-black text-white pt-28 pb-20 px-4">
      <div className="max-w-3xl mx-auto space-y-6">
        <span className="text-xs font-semibold tracking-[0.3em] text-violet-400 uppercase">Legal</span>
        <h1 className="font-heading font-extrabold text-4xl">Privacy Policy</h1>
        <p className="text-gray-400 leading-relaxed">
          SATURN respects your privacy and protects your business and personal information. Account credentials are encrypted, tenant business data is isolated per owner, and enquiry details are used strictly to deliver your requested digital solutions.
        </p>
        <Link href="/" className="inline-block text-sm text-violet-400 hover:text-violet-300">
          ← Back to SATURN
        </Link>
      </div>
    </main>
  )
}
