export type PaymentStatus = "pending" | "success" | "failed"

export interface Payment {
  id: string
  user_id: string
  razorpay_order_id: string
  razorpay_payment_id?: string
  razorpay_signature?: string
  amount: number
  currency: string
  plan_type: string
  sessions_granted: number
  status: PaymentStatus
  created_at: string
}

export interface RazorpayOrder {
  id: string
  amount: number
  currency: string
  receipt: string
}

export interface Plan {
  id: string
  name: string
  price: number
  sessions: number
  features: string[]
  popular?: boolean
}