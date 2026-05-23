"use client"
import { useState } from "react"
import { ChevronDown } from "lucide-react"

const faqs = [
  { q: "Kya yeh free hai?", a: "Haan! 2 free mock interviews milte hain — koi credit card nahi chahiye." },
  { q: "Kya AI ke questions real interview jaise hote hain?", a: "Bilkul! Gemini AI company-specific, role-specific questions generate karta hai." },
  { q: "Hindi mein practice kar sakte hain?", a: "Haan! Hindi aur English dono support karta hai." },
  { q: "Resume upload karne se kya fayda?", a: "AI aapka resume padh ke personalized questions banata hai. Yeh Pro feature hai." },
  { q: "Razorpay payment safe hai?", a: "Bilkul! Razorpay India ka most trusted payment gateway hai." },
  { q: "Refund policy kya hai?", a: "Payment ke 24 ghante ke andar refund request kar sakte hain agar service use nahi ki." },
]

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <section className="py-20 bg-slate-900">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Aksar Pooche Jaane Wale Sawaal</h2>
          <p className="text-slate-400">Koi aur sawaal hai? Contact karo!</p>
        </div>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
              <button className="w-full flex items-center justify-between p-5 text-left" onClick={() => setOpen(open === i ? null : i)}>
                <span className="text-white font-medium">{faq.q}</span>
                <ChevronDown className={`h-5 w-5 text-slate-400 transition-transform flex-shrink-0 ml-2 ${open === i ? "rotate-180" : ""}`} />
              </button>
              {open === i && (
                <div className="px-5 pb-5">
                  <p className="text-slate-400 text-sm leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}