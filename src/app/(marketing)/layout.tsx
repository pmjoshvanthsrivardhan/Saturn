import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import AIFloating from '@/components/ai/AIFloating'

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-[#000000]">
      <Navbar />
      <div className="relative">{children}</div>
      <Footer />
      <AIFloating />
    </div>
  )
}
