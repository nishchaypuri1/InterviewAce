"use client"
interface Props { question: string; questionNumber: number; interviewType: string }

export default function QuestionCard({ question, questionNumber, interviewType }: Props) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-xs text-slate-500 uppercase tracking-wide">Question {questionNumber}</span>
        <span className="text-xs bg-blue-600/20 text-blue-400 px-2 py-0.5 rounded-full">{interviewType}</span>
      </div>
      <p className="text-white text-lg leading-relaxed">{question}</p>
    </div>
  )
}
