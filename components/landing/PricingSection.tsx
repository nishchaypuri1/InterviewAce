"use client"
import Link from "next/link"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PLANS } from "@/constants/plans"

export default function PricingSection() {
  return (
    <section id="pricing" className="py-20 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-slate-400">Shuru karo free mein — upgrade karo jab ready ho</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PLANS.map((plan, i) => (
            <div
              key={plan.id}
              
              
              
              className={`relative bg-slate-900 border rounded-xl p-6 ${
                plan.popular ? "border-blue-500 ring-1 ring-blue-500" : "border-slate-800"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                  MOST POPULAR
                </div>
              )}
              <h3 className="text-white font-bold text-lg mb-1">{plan.name}</h3>
              <div className="mb-4">
                <span className="text-3xl font-bold text-white">₹{plan.price}</span>
                {plan.price > 0 && <span className="text-slate-400 text-sm">/{plan.label}</span>}
              </div>
              <ul className="space-y-2 mb-6">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-slate-300">
                    <Check className="h-4 w-4 text-green-400 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link href="/signup">
                <Button
                  className={`w-full ${plan.popular ? "bg-blue-600 hover:bg-blue-700" : "bg-slate-800 hover:bg-slate-700"}`}
                >
                  {plan.price === 0 ? "Start Free" : `Get ${plan.name}`}
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}