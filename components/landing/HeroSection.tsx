"use client"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Mic, Star } from "lucide-react"

export default function HeroSection() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 flex items-center pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <div
            
            
            
          >
            <div className="inline-flex items-center gap-2 bg-blue-600/20 border border-blue-500/30 rounded-full px-4 py-1.5 mb-6">
              <Star className="h-3.5 w-3.5 text-yellow-400 fill-yellow-400" />
              <span className="text-blue-300 text-sm">India ka #1 AI Interview Platform</span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Crack Your Dream Job{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
                Interview with AI
              </span>
            </h1>

            <p className="text-lg md:text-xl text-slate-400 mb-8 max-w-2xl mx-auto">
              Practice with India's smartest AI interviewer. Get real feedback,
              company-specific questions, and land your dream offer. Starting at just ₹49!
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link href="/signup">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 gap-2">
                  Start Free Interview <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="#how-it-works">
                <Button size="lg" variant="outline" className="border-slate-700 text-slate-300 hover:bg-slate-800 gap-2">
                  <Mic className="h-4 w-4" /> See How it Works
                </Button>
              </Link>
            </div>
          </div>

          <div
            
            
            
            className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto"
          >
            {[
              { label: "AI Score", value: "8.5/10", color: "text-green-400", bg: "bg-green-400/10 border-green-500/20" },
              { label: "Hired at TCS! 🎉", value: "Success Story", color: "text-blue-400", bg: "bg-blue-400/10 border-blue-500/20" },
              { label: "Instant Feedback", value: "Per Answer", color: "text-purple-400", bg: "bg-purple-400/10 border-purple-500/20" }
            ].map((card) => (
              <div key={card.label} className={`${card.bg} border rounded-xl p-4 text-center`}>
                <p className={`${card.color} font-bold text-lg`}>{card.value}</p>
                <p className="text-slate-400 text-sm">{card.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}