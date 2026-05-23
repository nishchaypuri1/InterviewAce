"use client"
import { useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { useUserStore } from "@/store/userStore"
import { Profile } from "@/types/user"

export function useUser() {
  const { profile, isLoading, setProfile, setLoading, clearProfile } = useUserStore()

  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true)
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { clearProfile(); setLoading(false); return }

      const { data } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single()

      if (data) setProfile(data as Profile)
      setLoading(false)
    }

    fetchProfile()
  }, [])

  const hasSessionsRemaining = () => {
    if (!profile) return false
    if (profile.plan_type === "pro") return true
    return profile.sessions_used < profile.sessions_limit
  }

  const sessionsRemaining = () => {
    if (!profile) return 0
    if (profile.plan_type === "pro") return 999
    return Math.max(0, profile.sessions_limit - profile.sessions_used)
  }

  return { profile, isLoading, hasSessionsRemaining, sessionsRemaining }
}