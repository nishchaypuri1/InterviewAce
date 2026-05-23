import { NextRequest, NextResponse } from "next/server"
import { createClient, createServiceClient } from "@/lib/supabase/server"
import { generateWithRetry } from "@/lib/gemini/client"
import { getQuestionPrompt } from "@/lib/gemini/prompts"

export async function POST(req: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

    const { sessionId, questionNumber } = await req.json()

    const serviceClient = await createServiceClient()
    const { data: session } = await serviceClient
      .from("sessions")
      .select("*")
      .eq("id", sessionId)
      .eq("user_id", user.id)
      .single()

    if (!session) return NextResponse.json({ error: "Session not found" }, { status: 404 })

    const { data: prevQuestions } = await serviceClient
      .from("questions")
      .select("question_text")
      .eq("session_id", sessionId)

    const previousQuestions = prevQuestions?.map((q) => q.question_text) || []

    const prompt = getQuestionPrompt({
      jobRole: session.job_role,
      interviewType: session.interview_type,
      companyName: session.company_name,
      language: session.language,
      questionNumber,
      totalQuestions: session.total_questions,
      previousQuestions,
    })

    const questionText = await generateWithRetry(prompt)

    const { data: question, error } = await serviceClient
      .from("questions")
      .insert({
        session_id: sessionId,
        question_number: questionNumber,
        question_text: questionText.trim(),
      })
      .select()
      .single()

    if (error) throw error

    return NextResponse.json({ question })
  } catch (err: unknown) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 })
  }
}