import Navbar from "@/components/layout/Navbar"
import PricingSection from "@/components/landing/PricingSection"
import Footer from "@/components/layout/Footer"

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-slate-950">
      <Navbar />
      <div className="pt-16">
        <PricingSection />
      </div>
      <Footer />
    </main>
  )
}
