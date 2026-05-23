import { NextRequest, NextResponse } from "next/server"
import { createClient, createServiceClient } from "@/lib/supabase/server"
import { generateWithRetry } from "@/lib/gemini/client"
import { getFeedbackPrompt } from "@/lib/gemini/prompts"
import { parseGeminiJSON, sanitizeAnswer } from "@/lib/gemini/helpers"
import { submitAnswerSchema } from "@/lib/validations/interview"
import { Feedback } from "@/types/interview"

export async function POST(req: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

    const body = await req.json()
    const parsed = submitAnswerSchema.safeParse(body)
    if (!parsed.success) return NextResponse.json({ error: parsed.error.message }, { status: 400 })

    const serviceClient = await createServiceClient()
    const { data: question } = await serviceClient
      .from("questions")
      .select("*, sessions(*)")
      .eq("id", parsed.data.questionId)
      .single()

    if (!question) return NextResponse.json({ error: "Question not found" }, { status: 404 })

    const session = (question as any).sessions

    const prompt = getFeedbackPrompt({
      jobRole: session.job_role,
      companyName: session.company_name,
      question: question.question_text,
      answer: sanitizeAnswer(parsed.data.answer),
    })

    const feedbackText = await generateWithRetry(prompt)
    const feedback = parseGeminiJSON<Feedback>(feedbackText)

    await serviceClient.from("questions").update({
      user_answer: parsed.data.answer,
      score: feedback.score,
      strengths: feedback.strengths,
      weaknesses: feedback.weaknesses,
      better_answer: feedback.better_answer,
      tip: feedback.tip,
      time_taken_seconds: parsed.data.timeTaken,
      answered_at: new Date().toISOString(),
    }).eq("id", parsed.data.questionId)

    const { data: allAnswered } = await serviceClient
      .from("questions")
      .select("score")
      .eq("session_id", parsed.data.sessionId)
      .not("score", "is", null)

    const avgScore = allAnswered
      ? allAnswered.reduce((acc, q) => acc + (q.score || 0), 0) / allAnswered.length
      : 0

    await serviceClient.from("sessions").update({
      questions_answered: allAnswered?.length || 0,
      total_score: parseFloat(avgScore.toFixed(1)),
    }).eq("id", parsed.data.sessionId)

    return NextResponse.json({ feedback })
  } catch (err: unknown) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 })
  }
}