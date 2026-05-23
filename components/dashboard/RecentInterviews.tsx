"use client"
import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Session } from "@/types/interview"
import { formatDate, getScoreColor } from "@/lib/utils"
import { Skeleton } from "@/components/ui/skeleton"
import Link from "next/link"

export default function RecentInterviews() {
  const [sessions, setSessions] = useState<Session[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetch = async () => {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return
      const { data } = await supabase
        .from("sessions")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(5)
      if (data) setSessions(data as Session[])
      setIsLoading(false)
    }
    fetch()
  }, [])

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-semibold">Recent Interviews</h3>
        <Link href="/history" className="text-blue-400 text-sm hover:underline">View all</Link>
      </div>
      {isLoading ? (
        <div className="space-y-3">
          {[1,2,3].map((i) => <Skeleton key={i} className="h-14 rounded-lg" />)}
        </div>
      ) : sessions.length === 0 ? (
        <p className="text-slate-500 text-sm text-center py-6">No interviews yet. Start your first one!</p>
      ) : (
        <div className="space-y-2">
          {sessions.map((s) => (
            <div key={s.id} className="flex items-center justify-between py-2 border-b border-slate-800 last:border-0">
              <div>
                <p className="text-white text-sm font-medium">{s.job_role}</p>
                <p className="text-slate-500 text-xs">{s.company_name} • {formatDate(s.created_at)}</p>
              </div>
              {s.status === "completed" && (
                <span className={`text-lg font-bold ${getScoreColor(s.total_score)}`}>
                  {s.total_score.toFixed(1)}
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}