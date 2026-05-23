import crypto from "crypto"

export function verifyRazorpaySignature({
  orderId,
  paymentId,
  signature
}: {
  orderId: string
  paymentId: string
  signature: string
}): boolean {
  const body = orderId + "|" + paymentId
  const expectedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
    .update(body)
    .digest("hex")
  return expectedSignature === signature
}

export function verifyWebhookSignature(body: string, signature: string): boolean {
  const expectedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
    .update(body)
    .digest("hex")
  return expectedSignature === signature
}

export function getPlanDetails(planType: string) {
  const plans: Record<string, { amount: number; sessions: number; label: string }> = {
    starter: { amount: 49, sessions: 1, label: "Starter - 1 Session" },
    basic: { amount: 99, sessions: 10, label: "Basic - 10 Sessions" },
    pro: { amount: 299, sessions: 999, label: "Pro - Unlimited Sessions" }
  }
  return plans[planType] || null
}