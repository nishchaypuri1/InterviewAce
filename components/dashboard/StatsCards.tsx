"use client"
import { Profile } from "@/types/user"
import { getScoreColor } from "@/lib/utils"
import { TrendingUp, Target, Flame, Award } from "lucide-react"

interface Props { profile: Profile | null }

export default function StatsCards({ profile }: Props) {
  if (!profile) return null
  const stats = [
    { label: "Total Sessions", value: profile.total_sessions, icon: Target, color: "text-blue-400", bg: "bg-blue-400/10" },
    { label: "Average Score", value: `${profile.average_score.toFixed(1)}/10`, icon: TrendingUp, color: getScoreColor(profile.average_score), bg: "bg-green-400/10" },
    { label: "Current Streak", value: `${profile.streak_count} days`, icon: Flame, color: "text-orange-400", bg: "bg-orange-400/10" },
    { label: "Sessions Left", value: profile.plan_type === "pro" ? "∞" : Math.max(0, profile.sessions_limit - profile.sessions_used), icon: Award, color: "text-purple-400", bg: "bg-purple-400/10" },
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((s) => (
        <div key={s.label} className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className={`${s.bg} w-10 h-10 rounded-lg flex items-center justify-center mb-3`}>
            <s.icon className={`h-5 w-5 ${s.color}`} />
          </div>
          <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
          <p className="text-slate-500 text-xs mt-0.5">{s.label}</p>
        </div>
      ))}
    </div>
  )
}
