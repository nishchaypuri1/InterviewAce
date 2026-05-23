import { z } from "zod"

export const updateProfileSchema = z.object({
  full_name: z.string().min(2, "Name too short").optional(),
  phone: z.string().length(10, "Invalid phone").optional(),
  preferred_language: z.enum(["english", "hindi"]).optional(),
  avatar_url: z.string().url().optional()
})

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>