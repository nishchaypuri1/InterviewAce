"use client"
import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import LoadingSpinner from "@/components/common/LoadingSpinner"

export default function AuthCallbackPage() {
  const router = useRouter()

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        router.push("/dashboard")
      } else {
        router.push("/login")
      }
    })
  }, [router])

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-950">
      <LoadingSpinner size="lg" />
    </div>
  )
}
