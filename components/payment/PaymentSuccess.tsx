"use client"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CheckCircle } from "lucide-react"

interface Props { planName: string }

export default function PaymentSuccess({ planName }: Props) {
  return (
    <div className="text-center space-y-4 py-8">
      <CheckCircle className="h-16 w-16 text-green-400 mx-auto" />
      <h2 className="text-2xl font-bold text-white">Payment Successful! 🎉</h2>
      <p className="text-slate-400">{planName} plan activate ho gaya!</p>
      <Link href="/interview/setup">
        <Button className="bg-blue-600 hover:bg-blue-700">Interview Shuru Karo →</Button>
      </Link>
    </div>
  )
}
