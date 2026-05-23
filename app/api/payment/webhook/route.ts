import { NextRequest, NextResponse } from "next/server"
import { verifyWebhookSignature } from "@/lib/razorpay/helpers"

export async function POST(req: NextRequest) {
  const body = await req.text()
  const signature = req.headers.get("x-razorpay-signature") || ""

  const isValid = verifyWebhookSignature(body, signature)
  if (!isValid) return NextResponse.json({ error: "Invalid signature" }, { status: 400 })

  const event = JSON.parse(body)
  console.log("Razorpay webhook:", event.event)

  return NextResponse.json({ received: true })
}
