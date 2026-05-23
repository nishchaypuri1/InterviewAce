"use client"
import { Feedback } from "@/types/interview"
import { getScoreColor, getScoreBadge } from "@/lib/utils"

interface Props { feedback: Feedback }

export default function FeedbackCard({ feedback }: Props) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-white font-semibold">AI Feedback</h3>
        <div className="text-right">
          <span className={`text-2xl font-bold ${getScoreColor(feedback.score)}`}>{feedback.score}/10</span>
          <span className="text-xs text-slate-500 block">{getScoreBadge(feedback.score)}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="bg-green-900/20 border border-green-800/30 rounded-lg p-3">
          <p className="text-green-400 text-xs font-semibold mb-1">✓ Strengths</p>
          <p className="text-slate-300 text-sm">{feedback.strengths}</p>
        </div>
        <div className="bg-red-900/20 border border-red-800/30 rounded-lg p-3">
          <p className="text-red-400 text-xs font-semibold mb-1">✗ To Improve</p>
          <p className="text-slate-300 text-sm">{feedback.weaknesses}</p>
        </div>
      </div>

      <div className="bg-blue-900/20 border border-blue-800/30 rounded-lg p-3">
        <p className="text-blue-400 text-xs font-semibold mb-1">💡 Model Answer</p>
        <p className="text-slate-300 text-sm leading-relaxed">{feedback.better_answer}</p>
      </div>

      <div className="bg-slate-800 rounded-lg p-3">
        <p className="text-yellow-400 text-xs font-semibold mb-1">🎯 Pro Tip</p>
        <p className="text-slate-300 text-sm">{feedback.tip}</p>
      </div>
    </div>
  )
}
