"use client"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { usePayment } from "@/hooks/usePayment"

interface Props {
  plan: { id: string; name: string; price: number; sessions: number; label: string; features: string[]; popular?: boolean }
  isCurrentPlan?: boolean
}

export default function PricingCard({ plan, isCurrentPlan }: Props) {
  const { initiatePayment, isLoading } = usePayment()

  return (
    <div className={`relative bg-slate-900 border rounded-xl p-6 ${plan.popular ? "border-blue-500 ring-1 ring-blue-500" : "border-slate-800"}`}>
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
        {plan.features.map((f) => (
          <li key={f} className="flex items-center gap-2 text-sm text-slate-300">
            <Check className="h-4 w-4 text-green-400 flex-shrink-0" />
            {f}
          </li>
        ))}
      </ul>
      {isCurrentPlan ? (
        <Button className="w-full bg-slate-700" disabled>Current Plan</Button>
      ) : plan.price === 0 ? (
        <Button className="w-full bg-slate-800 hover:bg-slate-700" disabled>Free Plan</Button>
      ) : (
        <Button
          className={`w-full ${plan.popular ? "bg-blue-600 hover:bg-blue-700" : "bg-slate-800 hover:bg-slate-700"}`}
          onClick={() => initiatePayment(plan.id)}
          disabled={isLoading}
        >
          {isLoading ? "Processing..." : `Get ${plan.name}`}
        </Button>
      )}
    </div>
  )
}
