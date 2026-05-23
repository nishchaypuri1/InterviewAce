"use client"
import { Mic, FileText, Building2, Globe, Zap, TrendingUp } from "lucide-react"

const features = [
  {
    icon: Zap,
    title: "AI-Powered Questions",
    description: "Real questions from top Indian companies like TCS, Infosys, Amazon India and more",
    color: "text-yellow-400",
    bg: "bg-yellow-400/10"
  },
  {
    icon: Mic,
    title: "Voice Mode",
    description: "Speak your answers naturally just like a real interview — no typing needed",
    color: "text-blue-400",
    bg: "bg-blue-400/10"
  },
  {
    icon: FileText,
    title: "Resume Analysis",
    description: "Upload your resume and AI generates personalized questions based on your experience",
    color: "text-green-400",
    bg: "bg-green-400/10"
  },
  {
    icon: Building2,
    title: "Company Specific Prep",
    description: "Prepare specifically for TCS, Infosys, Google India, Flipkart and 20+ companies",
    color: "text-purple-400",
    bg: "bg-purple-400/10"
  },
  {
    icon: Globe,
    title: "Hindi Support",
    description: "Practice in Hindi or English — India ka pehla bilingual interview platform",
    color: "text-orange-400",
    bg: "bg-orange-400/10"
  },
  {
    icon: TrendingUp,
    title: "Instant Feedback",
    description: "Score, strengths, weaknesses and model answer after every single question",
    color: "text-pink-400",
    bg: "bg-pink-400/10"
  }
]

export default function FeaturesSection() {
  return (
    <section id="features" className="py-20 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Sab Kuch Jo Chahiye Interview Crack Karne Ke Liye
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            InterviewAce has everything you need to prepare, practice, and land your dream job
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              
              
              
              className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-slate-700 transition-colors"
            >
              <div className={`${feature.bg} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                <feature.icon className={`h-6 w-6 ${feature.color}`} />
              </div>
              <h3 className="text-white font-semibold text-lg mb-2">{feature.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}