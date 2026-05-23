"use client"
import { Session } from "@/types/interview"
import { getScoreColor } from "@/lib/utils"

interface Props { sessions: Session[] }

export default function RoleBreakdown({ sessions }: Props) {
  const byRole = sessions.reduce((acc, s) => {
    if (!acc[s.job_role]) acc[s.job_role] = { total: 0, count: 0 }
    acc[s.job_role].total += s.total_score
    acc[s.job_role].count++
    return acc
  }, {} as Record<string, { total: number; count: number }>)

  const sorted = Object.entries(byRole)
    .map(([role, { total, count }]) => ({ role, avg: total / count }))
    .sort((a, b) => b.avg - a.avg)
    .slice(0, 5)

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
      <h3 className="text-white font-semibold mb-4">Top Roles by Score</h3>
      <div className="space-y-3">
        {sorted.map(({ role, avg }) => (
          <div key={role} className="flex items-center justify-between">
            <span className="text-slate-300 text-sm truncate flex-1 mr-2">{role}</span>
            <span className={`text-sm font-bold ${getScoreColor(avg)}`}>{avg.toFixed(1)}/10</span>
          </div>
        ))}
      </div>
    </div>
  )
}
