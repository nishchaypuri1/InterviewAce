"use client"
import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Session } from "@/types/interview"
import { formatDate, getScoreColor, getScoreBadge } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import EmptyState from "@/components/common/EmptyState"
import { History } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function HistoryPage() {
  const [sessions, setSessions] = useState<Session[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchHistory = async () => {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return
      const { data } = await supabase
        .from("sessions")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(50)
      if (data) setSessions(data as Session[])
      setIsLoading(false)
    }
    fetchHistory()
  }, [])

  if (isLoading) return <div className="flex justify-center h-48 items-center"><div className="animate-spin rounded-full h-8 w-8 border-2 border-slate-700 border-t-blue-500" /></div>

  if (sessions.length === 0) return (
    <EmptyState
      icon={History}
      title="Koi interview nahi mili"
      description="Abhi tak koi interview complete nahi ki. Shuru karo!"
      actionLabel="First Interview Shuru Karo"
      onAction={() => window.location.href = "/interview/setup"}
    />
  )

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Interview History</h1>
        <Link href="/interview/setup">
          <Button className="bg-blue-600 hover:bg-blue-700">New Interview</Button>
        </Link>
      </div>

      <div className="space-y-3">
        {sessions.map((session) => (
          <div key={session.id} className="bg-slate-900 border border-slate-800 rounded-xl p-4">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-white font-semibold">{session.job_role}</h3>
                <p className="text-slate-400 text-sm">{session.company_name} • {session.interview_type.toUpperCase()}</p>
                <p className="text-slate-500 text-xs mt-1">{formatDate(session.created_at)}</p>
              </div>
              <div className="text-right">
                {session.status === "completed" ? (
                  <>
                    <p className={`text-2xl font-bold ${getScoreColor(session.total_score)}`}>
                      {session.total_score.toFixed(1)}/10
                    </p>
                    <Badge variant="outline" className="text-xs border-slate-700 text-slate-400">
                      {getScoreBadge(session.total_score)}
                    </Badge>
                  </>
                ) : (
                  <Badge variant="outline" className="text-xs border-yellow-700 text-yellow-400">
                    {session.status}
                  </Badge>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
