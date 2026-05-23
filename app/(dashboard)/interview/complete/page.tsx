"use client"
import Link from "next/link"
import { useInterviewStore } from "@/store/interviewStore"
import ScoreCard from "@/components/interview/ScoreCard"
import { Button } from "@/components/ui/button"
import { getHiringColor } from "@/lib/utils"
import { RotateCcw, TrendingUp } from "lucide-react"

export default function InterviewCompletePage() {
  const { summary, currentSession, resetInterview } = useInterviewStore()

  if (!summary) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4">
        <p className="text-slate-400">No summary available.</p>
        <Link href="/dashboard"><Button>Dashboard Par Jao</Button></Link>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="text-center">
        <div className="text-5xl mb-3">🎉</div>
        <h1 className="text-3xl font-bold text-white">Interview Complete!</h1>
        <p className="text-slate-400 mt-2">
          {currentSession?.job_role} at {currentSession?.company_name}
        </p>
      </div>

      <ScoreCard summary={summary} />

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
        <h3 className="text-white font-semibold mb-2">Hiring Likelihood</h3>
        <p className={`text-2xl font-bold ${getHiringColor(summary.hiring_likelihood)}`}>
          {summary.hiring_likelihood}
        </p>
        <p className="text-slate-400 text-sm mt-3">{summary.overall_feedback}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <h3 className="text-green-400 font-semibold mb-2">Top Strengths</h3>
          <ul className="space-y-1">
            {summary.top_strengths.map((s, i) => (
              <li key={i} className="text-slate-300 text-sm flex gap-2">
                <span className="text-green-400">✓</span> {s}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <h3 className="text-orange-400 font-semibold mb-2">Areas to Improve</h3>
          <ul className="space-y-1">
            {summary.areas_to_improve.map((a, i) => (
              <li key={i} className="text-slate-300 text-sm flex gap-2">
                <span className="text-orange-400">→</span> {a}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex gap-3">
        <Link href="/interview/setup" className="flex-1">
          <Button onClick={resetInterview} className="w-full bg-blue-600 hover:bg-blue-700 gap-2">
            <RotateCcw className="h-4 w-4" /> Phir Practice Karo
          </Button>
        </Link>
        <Link href="/progress" className="flex-1">
          <Button variant="outline" className="w-full border-slate-700 text-slate-300 gap-2">
            <TrendingUp className="h-4 w-4" /> Progress Dekho
          </Button>
        </Link>
      </div>
    </div>
  )
}
