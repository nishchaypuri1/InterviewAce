import { NextRequest, NextResponse } from "next/server"
import { createClient, createServiceClient } from "@/lib/supabase/server"
import { createInterviewSchema } from "@/lib/validations/interview"

export async function POST(req: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

    const body = await req.json()
    const parsed = createInterviewSchema.safeParse(body)
    if (!parsed.success) return NextResponse.json({ error: parsed.error.message }, { status: 400 })

    const serviceClient = await createServiceClient()
    const { data: profile } = await serviceClient
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .single()

    if (!profile) return NextResponse.json({ error: "Profile not found" }, { status: 404 })

    if (profile.plan_type !== "pro" && profile.sessions_used >= profile.sessions_limit) {
      return NextResponse.json({ error: "Session limit reached. Please upgrade." }, { status: 403 })
    }

    const { data: session, error } = await serviceClient
      .from("sessions")
      .insert({
        user_id: user.id,
        job_role: parsed.data.jobRole,
        interview_type: parsed.data.interviewType,
        company_name: parsed.data.companyName,
        language: parsed.data.language,
        resume_url: parsed.data.resumeUrl,
        total_questions: 5,
        questions_answered: 0,
        total_score: 0,
        status: "active",
      })
      .select()
      .single()

    if (error) throw error

    await serviceClient
      .from("profiles")
      .update({
        sessions_used: profile.sessions_used + 1,
        last_session_date: new Date().toISOString(),
      })
      .eq("id", user.id)

    return NextResponse.json({ session })
  } catch (err: unknown) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 })
  }
}