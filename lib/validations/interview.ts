import { z } from "zod"

export const createInterviewSchema = z.object({
  jobRole: z.string().min(1, "Job role is required"),
  interviewType: z.enum(["hr", "technical", "mixed"]),
  companyName: z.string().default("General"),
  language: z.enum(["english", "hindi"]).default("english"),
  resumeUrl: z.string().optional()
})

export const submitAnswerSchema = z.object({
  questionId: z.string().uuid(),
  sessionId: z.string().uuid(),
  answer: z.string().min(10, "Answer too short").max(2000),
  timeTaken: z.number().optional()
})

export type CreateInterviewInput = z.infer<typeof createInterviewSchema>
export type SubmitAnswerInput = z.infer<typeof submitAnswerSchema>