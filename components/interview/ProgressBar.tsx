"use client"
import { Progress } from "@/components/ui/progress"

interface Props { current: number; total: number }

export default function ProgressBar({ current, total }: Props) {
  const pct = total > 0 ? (current / total) * 100 : 0
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs text-slate-500">
        <span>{current} / {total} completed</span>
        <span>{Math.round(pct)}%</span>
      </div>
      <Progress value={pct} />
    </div>
  )
}
