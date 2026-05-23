"use client"
import { useProgress } from "@/hooks/useProgress"
import { getScoreColor } from "@/lib/utils"
import ScoreChart from "@/components/dashboard/ScoreChart"
import RoleBreakdown from "@/components/dashboard/RoleBreakdown"
import LoadingSpinner from "@/components/common/LoadingSpinner"
import EmptyState from "@/components/common/EmptyState"
import { TrendingUp } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function ProgressPage() {
  const { sessions, isLoading, averageScore, bestScore, chartData } = useProgress()

  if (isLoading) return <div className="flex justify-center h-48 items-center"><LoadingSpinner /></div>

  if (sessions.length === 0) return (
    <EmptyState
      icon={TrendingUp}
      title="Koi data nahi"
      description="Interview complete karo toh yahan progress dikhegi!"
      actionLabel="Interview Shuru Karo"
      onAction={() => window.location.href = "/interview/setup"}
    />
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Your Progress</h1>
        <Link href="/interview/setup">
          <Button className="bg-blue-600 hover:bg-blue-700">New Interview</Button>
        </Link>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-center">
          <p className={`text-3xl font-bold ${getScoreColor(averageScore)}`}>{averageScore.toFixed(1)}</p>
          <p className="text-slate-400 text-sm">Average Score</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-center">
          <p className={`text-3xl font-bold ${getScoreColor(bestScore)}`}>{bestScore.toFixed(1)}</p>
          <p className="text-slate-400 text-sm">Best Score</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-center">
          <p className="text-3xl font-bold text-blue-400">{sessions.length}</p>
          <p className="text-slate-400 text-sm">Total Sessions</p>
        </div>
      </div>

      <ScoreChart data={chartData} />
      <RoleBreakdown sessions={sessions} />
    </div>
  )
}
