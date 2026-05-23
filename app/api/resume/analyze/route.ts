import { NextRequest, NextResponse } from "next/server"
import { createClient, createServiceClient } from "@/lib/supabase/server"

export async function POST(req: NextRequest) {
  try {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

    const formData = await req.formData()
    const file = formData.get("resume") as File
    if (!file) return NextResponse.json({ error: "No file uploaded" }, { status: 400 })

    if (file.size > 5 * 1024 * 1024) return NextResponse.json({ error: "File too large (max 5MB)" }, { status: 400 })

    const serviceClient = createServiceClient()
    const fileName = `${user.id}/${Date.now()}_${file.name}`
    const { data, error } = await serviceClient.storage.from("resumes").upload(fileName, file, { upsert: true })

    if (error) throw error

    const { data: { publicUrl } } = serviceClient.storage.from("resumes").getPublicUrl(data.path)

    return NextResponse.json({ url: publicUrl })
  } catch (err: unknown) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 })
  }
}
