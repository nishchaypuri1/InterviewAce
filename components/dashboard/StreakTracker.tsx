"use client"
import { Flame } from "lucide-react"

interface Props { streak: number; lastSession: string | null }

export default function StreakTracker({ streak, lastSession }: Props) {
  if (streak === 0) return null
  return (
    <div className="bg-gradient-to-r from-orange-900/30 to-red-900/20 border border-orange-800/30 rounded-xl p-4 flex items-center gap-3">
      <div className="bg-orange-500/20 p-2 rounded-lg">
        <Flame className="h-6 w-6 text-orange-400" />
      </div>
      <div>
        <p className="text-white font-semibold">{streak} Day Streak! 🔥</p>
        <p className="text-orange-300/70 text-sm">Practice today to keep your streak alive</p>
      </div>
    </div>
  )
}