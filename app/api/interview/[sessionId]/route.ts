import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function GET(req: NextRequest, { params }: { params: { sessionId: string } }) {
  try {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

    const { data: session } = await supabase.from("sessions").select("*").eq("id", params.sessionId).eq("user_id", user.id).single()
    if (!session) return NextResponse.json({ error: "Session not found" }, { status: 404 })

    return NextResponse.json({ session })
  } catch (err: unknown) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 })
  }
}
