import { NextRequest, NextResponse } from "next/server"
import { createClient, createServiceClient } from "@/lib/supabase/server"
import { verifyRazorpaySignature, getPlanDetails } from "@/lib/razorpay/helpers"
import { verifyPaymentSchema } from "@/lib/validations/payment"

export async function POST(req: NextRequest) {
  try {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

    const body = await req.json()
    const parsed = verifyPaymentSchema.safeParse(body)
    if (!parsed.success) return NextResponse.json({ error: "Invalid data" }, { status: 400 })

    const isValid = verifyRazorpaySignature({
      orderId: parsed.data.orderId,
      paymentId: parsed.data.paymentId,
      signature: parsed.data.signature,
    })

    if (!isValid) return NextResponse.json({ error: "Invalid signature" }, { status: 400 })

    const plan = getPlanDetails(parsed.data.planType)
    if (!plan) return NextResponse.json({ error: "Plan not found" }, { status: 404 })

    const serviceClient = createServiceClient()
    await serviceClient.from("payments").insert({
      user_id: user.id,
      razorpay_order_id: parsed.data.orderId,
      razorpay_payment_id: parsed.data.paymentId,
      razorpay_signature: parsed.data.signature,
      amount: plan.amount,
      currency: "INR",
      plan_type: parsed.data.planType,
      sessions_granted: plan.sessions,
      status: "success",
    })

    const { data: profile } = await serviceClient.from("profiles").select("*").eq("id", user.id).single()
    if (profile) {
      await serviceClient.from("profiles").update({
        plan_type: parsed.data.planType === "pro" ? "pro" : "basic",
        sessions_limit: profile.sessions_limit + plan.sessions,
        plan_expires_at: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      }).eq("id", user.id)
    }

    return NextResponse.json({ success: true, sessionsLimit: (profile?.sessions_limit || 0) + plan.sessions })
  } catch (err: unknown) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 })
  }
}
