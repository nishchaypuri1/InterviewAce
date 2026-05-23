"use client"
import { InterviewSummary } from "@/types/interview"
import { getScoreColor } from "@/lib/utils"

interface Props { summary: InterviewSummary }

export default function ScoreCard({ summary }: Props) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-center">
      <p className="text-slate-400 text-sm mb-2">Overall Score</p>
      <p className={`text-6xl font-bold ${getScoreColor(summary.overall_score)}`}>
        {summary.overall_score.toFixed(1)}
      </p>
      <p className="text-slate-500 text-sm mt-1">out of 10</p>
    </div>
  )
}
