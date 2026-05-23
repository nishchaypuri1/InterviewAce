import { z } from "zod"

export const createOrderSchema = z.object({
  planType: z.enum(["starter", "basic", "pro"])
})

export const verifyPaymentSchema = z.object({
  orderId: z.string(),
  paymentId: z.string(),
  signature: z.string(),
  planType: z.enum(["starter", "basic", "pro"])
})

export type CreateOrderInput = z.infer<typeof createOrderSchema>
export type VerifyPaymentInput = z.infer<typeof verifyPaymentSchema>