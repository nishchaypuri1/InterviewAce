"use client"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-r from-blue-900 to-indigo-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div
          
          
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Aaj Hi Shuru Karo — Bilkul Free! 🚀
          </h2>
          <p className="text-blue-200 mb-8 text-lg">
            2 free interviews milte hain — koi credit card nahi chahiye
          </p>
          <Link href="/signup">
            <Button size="lg" className="bg-white text-blue-900 hover:bg-blue-50 font-bold px-8 gap-2">
              Start Free Interview <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}