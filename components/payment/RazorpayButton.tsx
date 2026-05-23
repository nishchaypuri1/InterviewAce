"use client"
import { Button } from "@/components/ui/button"
import { usePayment } from "@/hooks/usePayment"
import { Zap } from "lucide-react"

interface Props { planType: string; label?: string }

export default function RazorpayButton({ planType, label }: Props) {
  const { initiatePayment, isLoading } = usePayment()
  return (
    <Button
      onClick={() => initiatePayment(planType)}
      disabled={isLoading}
      className="bg-blue-600 hover:bg-blue-700 gap-2"
    >
      <Zap className="h-4 w-4" />
      {isLoading ? "Processing..." : label || "Buy Now"}
    </Button>
  )
}
