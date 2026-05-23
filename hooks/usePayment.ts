"use client"
import { useState } from "react"
import { useUserStore } from "@/store/userStore"
import toast from "react-hot-toast"

export function usePayment() {
  const [isLoading, setIsLoading] = useState(false)
  const { profile, updateProfile } = useUserStore()

  const initiatePayment = async (planType: string) => {
    setIsLoading(true)
    try {
      const orderRes = await fetch("/api/payment/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ planType })
      })
      const order = await orderRes.json()
      if (!orderRes.ok) throw new Error(order.error)

      const script = document.createElement("script")
      script.src = "https://checkout.razorpay.com/v1/checkout.js"
      document.body.appendChild(script)

      script.onload = () => {
        const options = {
          key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
          amount: order.amount,
          currency: order.currency,
          name: "InterviewAce",
          description: order.description,
          order_id: order.orderId,
          prefill: {
            name: profile?.full_name || "",
            email: profile?.email || ""
          },
          theme: { color: "#3B82F6" },
          handler: async (response: any) => {
            const verifyRes = await fetch("/api/payment/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                orderId: response.razorpay_order_id,
                paymentId: response.razorpay_payment_id,
                signature: response.razorpay_signature,
                planType
              })
            })
            const verify = await verifyRes.json()
            if (verify.success) {
              toast.success("Payment successful! 🎉")
              updateProfile({
                plan_type: planType === "pro" ? "pro" : "basic",
                sessions_limit: verify.sessionsLimit
              })
            } else {
              toast.error("Payment verification failed")
            }
          }
        }
        const rzp = new (window as any).Razorpay(options)
        rzp.open()
      }
    } catch (err: any) {
      toast.error(err.message || "Payment failed")
    } finally {
      setIsLoading(false)
    }
  }

  return { initiatePayment, isLoading }
}