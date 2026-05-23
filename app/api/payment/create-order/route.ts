import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"
import { razorpay } from "@/lib/razorpay/client"
import { getPlanDetails } from "@/lib/razorpay/helpers"
import { createOrderSchema } from "@/lib/validations/payment"

export async function POST(req: NextRequest) {
  try {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

    const body = await req.json()
    const parsed = createOrderSchema.safeParse(body)
    if (!parsed.success) return NextResponse.json({ error: "Invalid plan" }, { status: 400 })

    const plan = getPlanDetails(parsed.data.planType)
    if (!plan) return NextResponse.json({ error: "Plan not found" }, { status: 404 })

    const order = await razorpay.orders.create({
      amount: plan.amount * 100,
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
      notes: { userId: user.id, planType: parsed.data.planType },
    })

    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      description: plan.label,
    })
  } catch (err: unknown) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 })
  }
}
