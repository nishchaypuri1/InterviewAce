import { NextRequest, NextResponse } from "next/server"
import { createClient, createServiceClient } from "@/lib/supabase/server"
import { generateWithRetry } from "@/lib/gemini/client"
import { getSummaryPrompt } from "@/lib/gemini/prompts"
import { parseGeminiJSON } from "@/lib/gemini/helpers"
import { InterviewSummary } from "@/types/interview"

export async function POST(req: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

    const { sessionId } = await req.json()

    const serviceClient = await createServiceClient()
    const { data: session } = await serviceClient
      .from("sessions")
      .select("*")
      .eq("id", sessionId)
      .eq("user_id", user.id)
      .single()

    if (!session) return NextResponse.json({ error: "Session not found" }, { status: 404 })

    const { data: questions } = await serviceClient
      .from("questions")
      .select("*")
      .eq("session_id", sessionId)
      .order("question_number")

    const questionsAndAnswers = (questions || [])
      .filter((q) => q.user_answer)
      .map((q) => ({
        question: q.question_text,
        answer: q.user_answer!,
        score: q.score || 0,
      }))

    const prompt = getSummaryPrompt({
      jobRole: session.job_role,
      companyName: session.company_name,
      questionsAndAnswers,
    })

    const summaryText = await generateWithRetry(prompt)
    const summary = parseGeminiJSON<InterviewSummary>(summaryText)

    await serviceClient.from("sessions").update({
      status: "completed",
      overall_feedback: summary.overall_feedback,
      top_strengths: summary.top_strengths,
      areas_to_improve: summary.areas_to_improve,
      hiring_likelihood: summary.hiring_likelihood,
      recommended_resources: summary.recommended_resources,
      total_score: summary.overall_score,
      completed_at: new Date().toISOString(),
    }).eq("id", sessionId)

    const { data: profile } = await serviceClient
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .single()

    if (profile) {
      const newAvg = ((profile.average_score * profile.total_sessions) + summary.overall_score) / (profile.total_sessions + 1)
      await serviceClient.from("profiles").update({
        total_sessions: profile.total_sessions + 1,
        average_score: parseFloat(newAvg.toFixed(1)),
      }).eq("id", user.id)
    }

    return NextResponse.json({ summary })
  } catch (err: unknown) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 })
  }
}