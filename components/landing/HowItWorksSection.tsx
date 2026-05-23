"use client"
import { Settings, MessageSquare, TrendingUp } from "lucide-react"

const steps = [
  {
    step: "01",
    icon: Settings,
    title: "Choose Your Role & Company",
    description: "Select from 30+ job roles and 20+ Indian companies. Upload your resume for personalized questions."
  },
  {
    step: "02",
    icon: MessageSquare,
    title: "Practice with AI Interviewer",
    description: "Answer questions by typing or speaking. AI asks progressive questions just like a real interviewer."
  },
  {
    step: "03",
    icon: TrendingUp,
    title: "Get Detailed Feedback & Improve",
    description: "Get score, strengths, weaknesses and model answers after each question. Track your improvement."
  }
]

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            3 Simple Steps to Interview Success
          </h2>
          <p className="text-slate-400">Start practicing in under 2 minutes</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <div
              key={step.step}
              
              
              
              className="text-center relative"
            >
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-[60%] w-full h-0.5 bg-slate-700 z-0" />
              )}
              <div className="relative z-10">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <step.icon className="h-7 w-7 text-white" />
                </div>
                <div className="text-blue-400 text-sm font-bold mb-2">STEP {step.step}</div>
                <h3 className="text-white font-semibold text-lg mb-3">{step.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}