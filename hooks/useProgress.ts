"use client"
import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Session } from "@/types/interview"

export function useProgress() {
  const [sessions, setSessions] = useState<Session[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchSessions = async () => {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      const { data } = await supabase
        .from("sessions")
        .select("*")
        .eq("user_id", user.id)
        .eq("status", "completed")
        .order("created_at", { ascending: false })
        .limit(20)

      if (data) setSessions(data as Session[])
      setIsLoading(false)
    }
    fetchSessions()
  }, [])

  const averageScore = sessions.length
    ? sessions.reduce((acc, s) => acc + s.total_score, 0) / sessions.length
    : 0

  const bestScore = sessions.length
    ? Math.max(...sessions.map((s) => s.total_score))
    : 0

  const chartData = sessions
    .slice()
    .reverse()
    .map((s, i) => ({
      name: `Session ${i + 1}`,
      score: s.total_score,
      role: s.job_role
    }))

  return { sessions, isLoading, averageScore, bestScore, chartData }
}